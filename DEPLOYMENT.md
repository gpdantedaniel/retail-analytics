# AWS Deployment Guide

This guide covers deploying your Gift Bundler Analytics dashboard as a static site on AWS.

## Prerequisites

- AWS Account
- AWS CLI installed and configured (`aws configure`)
- Node.js and npm installed

## Option 1: AWS S3 + CloudFront (Recommended)

### Step 1: Build the Static Site

```bash
npm run build
```

This creates a static export in the `out/` directory.

### Step 2: Create S3 Bucket

```bash
# Replace 'your-bucket-name' with your desired bucket name
aws s3 mb s3://your-bucket-name --region us-east-1
```

### Step 3: Configure S3 for Static Website Hosting

```bash
aws s3 website s3://your-bucket-name --index-document index.html --error-document 404.html
```

### Step 4: Upload Files to S3

```bash
aws s3 sync out/ s3://your-bucket-name --delete
```

### Step 5: Set Bucket Policy for Public Access

Create a file `bucket-policy.json`:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::your-bucket-name/*"
    }
  ]
}
```

Apply the policy:

```bash
aws s3api put-bucket-policy --bucket your-bucket-name --policy file://bucket-policy.json
```

### Step 6: (Optional) Set Up CloudFront CDN

1. Go to AWS CloudFront Console
2. Create a new distribution
3. Set Origin Domain to your S3 bucket website endpoint
4. Configure SSL certificate (use AWS Certificate Manager)
5. Set default root object to `index.html`
6. Create distribution and wait for deployment

Your site will be available at the CloudFront URL (e.g., `https://d111111abcdef8.cloudfront.net`)

## Option 2: AWS Amplify (Easiest)

### Step 1: Install Amplify CLI

```bash
npm install -g @aws-amplify/cli
amplify configure
```

### Step 2: Initialize Amplify

```bash
amplify init
```

Follow the prompts:
- Enter a name for the project
- Choose your default editor
- Choose JavaScript as the app type
- Choose React as the framework
- Set build command: `npm run build`
- Set distribution directory: `out`

### Step 3: Add Hosting

```bash
amplify add hosting
```

Choose:
- Hosting with Amplify Console (Managed hosting with custom domains, SSL)
- Manual deployment

### Step 4: Publish

```bash
amplify publish
```

Your site will be deployed and you'll get a URL like: `https://main.d1234567890.amplifyapp.com`

## Option 3: Quick Deploy Script

I've created a deployment script for you. Run:

```bash
chmod +x deploy-to-s3.sh
./deploy-to-s3.sh your-bucket-name
```

## Environment Variables

If you need to add environment variables (for API endpoints, etc.):

1. Create `.env.local` file:
```
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
```

2. Use in your code:
```typescript
const apiUrl = process.env.NEXT_PUBLIC_API_URL;
```

## Custom Domain Setup

### For S3 + CloudFront:
1. Register domain in Route 53 or use existing domain
2. Create SSL certificate in AWS Certificate Manager
3. Add certificate to CloudFront distribution
4. Create Route 53 A record pointing to CloudFront

### For Amplify:
1. Go to Amplify Console
2. Click "Domain management"
3. Add your custom domain
4. Follow DNS configuration instructions

## Continuous Deployment

### GitHub Actions (for S3):

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to S3

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - uses: jakejarvis/s3-sync-action@master
        with:
          args: --delete
        env:
          AWS_S3_BUCKET: ${{ secrets.AWS_S3_BUCKET }}
          AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
          AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          AWS_REGION: 'us-east-1'
          SOURCE_DIR: 'out'
```

## Monitoring

- Enable CloudWatch logs for CloudFront
- Set up S3 access logging
- Use AWS CloudWatch dashboards for monitoring

## Cost Estimation

- S3 Storage: ~$0.023 per GB/month
- S3 Requests: ~$0.0004 per 1,000 requests
- CloudFront: ~$0.085 per GB transferred
- Amplify: Free tier includes 1,000 build minutes/month

## Troubleshooting

### 404 Errors on Refresh
- Ensure CloudFront error pages redirect 404 to index.html with 200 status
- Or use S3 error document configuration

### CORS Issues
- Configure S3 bucket CORS if calling APIs from different domains

### Build Failures
- Check Node.js version compatibility
- Ensure all dependencies are in package.json
- Run `npm ci` instead of `npm install` for consistent builds

## Security Best Practices

1. Enable CloudFront with HTTPS only
2. Use AWS WAF for additional security
3. Enable S3 bucket versioning
4. Set up CloudTrail for audit logging
5. Use IAM roles with least privilege
6. Enable MFA for AWS account

## Next Steps

After deployment:
1. Set up monitoring and alerts
2. Configure custom domain
3. Enable HTTPS
4. Set up CI/CD pipeline
5. Configure caching headers for optimal performance
