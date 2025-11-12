#!/bin/bash

# AWS S3 Deployment Script for Gift Bundler Analytics
# Usage: ./deploy-to-s3.sh your-bucket-name [aws-region]

set -e

BUCKET_NAME=$1
AWS_REGION=${2:-us-east-1}

if [ -z "$BUCKET_NAME" ]; then
    echo "Error: Bucket name is required"
    echo "Usage: ./deploy-to-s3.sh your-bucket-name [aws-region]"
    exit 1
fi

echo "🚀 Starting deployment to AWS S3..."
echo "Bucket: $BUCKET_NAME"
echo "Region: $AWS_REGION"
echo ""

# Build the application
echo "📦 Building Next.js application..."
npm run build

if [ ! -d "out" ]; then
    echo "❌ Error: Build failed - 'out' directory not found"
    exit 1
fi

echo "✅ Build completed successfully"
echo ""

# Check if bucket exists
echo "🔍 Checking if S3 bucket exists..."
if aws s3 ls "s3://$BUCKET_NAME" 2>&1 | grep -q 'NoSuchBucket'; then
    echo "📦 Creating S3 bucket..."
    aws s3 mb "s3://$BUCKET_NAME" --region "$AWS_REGION"
    
    echo "🌐 Configuring bucket for static website hosting..."
    aws s3 website "s3://$BUCKET_NAME" \
        --index-document index.html \
        --error-document 404.html
    
    echo "🔓 Setting bucket policy for public access..."
    cat > /tmp/bucket-policy.json <<EOF
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::$BUCKET_NAME/*"
    }
  ]
}
EOF
    
    aws s3api put-bucket-policy \
        --bucket "$BUCKET_NAME" \
        --policy file:///tmp/bucket-policy.json
    
    rm /tmp/bucket-policy.json
else
    echo "✅ Bucket exists"
fi

echo ""
echo "📤 Uploading files to S3..."
aws s3 sync out/ "s3://$BUCKET_NAME" \
    --delete \
    --cache-control "public, max-age=31536000, immutable" \
    --exclude "*.html" \
    --exclude "*.json"

# Upload HTML and JSON with different cache settings
aws s3 sync out/ "s3://$BUCKET_NAME" \
    --delete \
    --cache-control "public, max-age=0, must-revalidate" \
    --exclude "*" \
    --include "*.html" \
    --include "*.json"

echo ""
echo "✅ Deployment completed successfully!"
echo ""
echo "🌍 Your site is available at:"
echo "http://$BUCKET_NAME.s3-website-$AWS_REGION.amazonaws.com"
echo ""
echo "💡 Next steps:"
echo "1. Set up CloudFront for HTTPS and better performance"
echo "2. Configure a custom domain"
echo "3. Enable CloudWatch monitoring"
echo ""
