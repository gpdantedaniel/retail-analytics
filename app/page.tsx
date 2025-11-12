"use client";

import { MetricCard } from "@/components/dashboard/metric-card";
import { TimeSeriesChart } from "@/components/dashboard/time-series-chart";
import { ConversionFunnel } from "@/components/dashboard/conversion-funnel";
import { BarChartCard } from "@/components/dashboard/bar-chart-card";
import { PieChartCard } from "@/components/dashboard/pie-chart-card";
import { KeywordCloud } from "@/components/dashboard/keyword-cloud";
import { TrendCard } from "@/components/dashboard/trend-card";
import { StyleArchetypeTable } from "@/components/dashboard/style-archetype-table";
import { PipelineStatus } from "@/components/dashboard/pipeline-status";
import { DataFreshnessCard } from "@/components/dashboard/data-freshness-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { syntheticData } from "@/lib/synthetic-data";
import { 
  TrendingUp, 
  DollarSign, 
  Star, 
  Target,
  Activity,
  Clock,
  AlertCircle,
  Users,
  Download
} from "lucide-react";

export default function DashboardPage() {
  const handleExportToExcel = () => {
    // Mock export functionality - in production, this would generate an actual XLSX file
    alert("Exporting analytics data to XLSX...\n\nThis would download a comprehensive Excel file with all metrics, time-series data, and visualizations.");
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight">Gift Bundler Analytics</h1>
            <p className="text-muted-foreground">
              Track performance, user satisfaction, and business metrics
            </p>
          </div>
          <Button onClick={handleExportToExcel} className="gap-2">
            <Download className="h-4 w-4" />
            Export to Excel
          </Button>
        </div>

        {/* Real-time Metrics */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            title="Active Users"
            value={syntheticData.realTime.activeUsers}
            icon={<Users className="h-4 w-4 text-muted-foreground" />}
          />
          <MetricCard
            title="Avg Generation Time"
            value={syntheticData.realTime.avgGenerationTime}
            suffix="s"
            icon={<Clock className="h-4 w-4 text-muted-foreground" />}
          />
          <MetricCard
            title="Error Rate"
            value={syntheticData.realTime.errorRate}
            suffix="%"
            icon={<AlertCircle className="h-4 w-4 text-muted-foreground" />}
          />
          <MetricCard
            title="Requests/Min"
            value={syntheticData.realTime.requestsPerMinute}
            icon={<Activity className="h-4 w-4 text-muted-foreground" />}
          />
        </div>

        {/* KPI Summary */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            title="Bundle Acceptance Rate"
            value={syntheticData.kpis.bundleAcceptanceRate}
            suffix="%"
            change={5.2}
            icon={<TrendingUp className="h-4 w-4 text-muted-foreground" />}
          />
          <MetricCard
            title="Avg Bundle Value"
            value={`$${syntheticData.kpis.avgBundleValue}`}
            change={3.8}
            icon={<DollarSign className="h-4 w-4 text-muted-foreground" />}
          />
          <MetricCard
            title="User Satisfaction"
            value={syntheticData.kpis.userSatisfaction}
            suffix="/5"
            change={2.1}
            icon={<Star className="h-4 w-4 text-muted-foreground" />}
          />
          <MetricCard
            title="Budget Adherence"
            value={syntheticData.kpis.budgetAdherence}
            suffix="%"
            change={1.5}
            icon={<Target className="h-4 w-4 text-muted-foreground" />}
          />
        </div>

        {/* Tabbed Content */}
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="quality">Bundle Metrics</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="business">Business</TabsTrigger>
            <TabsTrigger value="trends">Trends & Insights</TabsTrigger>
            <TabsTrigger value="pipelines">Data Pipelines</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <TimeSeriesChart
                title="Bundle Acceptance Rate"
                description="Percentage of bundles accepted over time"
                data={syntheticData.acceptanceRate}
                dataKeys={[{ key: "value", color: "#3b82f6", label: "Acceptance %" }]}
                type="area"
              />
              <TimeSeriesChart
                title="Average Bundle Value"
                description="Revenue per bundle over time"
                data={syntheticData.bundleValue}
                dataKeys={[{ key: "value", color: "#10b981", label: "Value ($)" }]}
                type="line"
              />
            </div>

            <ConversionFunnel data={syntheticData.conversionFunnel} />

            <div className="grid gap-4 md:grid-cols-2">
              <PieChartCard
                title="Product Category Distribution"
                description="Most popular categories in bundles"
                data={syntheticData.categoryDistribution}
                dataKey="value"
                nameKey="category"
              />
              <BarChartCard
                title="Occasion Breakdown"
                description="Bundle creation by occasion type"
                data={syntheticData.occasionBreakdown}
                dataKey="percentage"
                xAxisKey="occasion"
                color="#8b5cf6"
              />
            </div>
          </TabsContent>

          <TabsContent value="quality" className="space-y-4">
            <TimeSeriesChart
              title="Bundle Quality Metrics"
              description="Coherence, budget adherence, and diversity scores"
              data={syntheticData.bundleQuality}
              dataKeys={[
                { key: "coherence", color: "#3b82f6", label: "Coherence" },
                { key: "budgetAdherence", color: "#10b981", label: "Budget Adherence" },
                { key: "diversity", color: "#f59e0b", label: "Diversity" }
              ]}
              type="line"
            />

            <div className="grid gap-4 md:grid-cols-2">
              <TimeSeriesChart
                title="User Satisfaction Score"
                description="Average rating out of 5 stars"
                data={syntheticData.userSatisfaction}
                dataKeys={[{ key: "value", color: "#ec4899", label: "Rating" }]}
                type="area"
              />
              <BarChartCard
                title="Recommendation Accuracy"
                description="Recipient feedback: How often we nail the occasion and style"
                data={syntheticData.recommendationAccuracy}
                dataKey="accuracy"
                xAxisKey="category"
                color="#6366f1"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {syntheticData.engagement.slice(0, 3).map((item, idx) => (
                <MetricCard
                  key={idx}
                  title={`Avg ${idx === 0 ? 'Sessions' : idx === 1 ? 'Duration' : 'Iterations'}`}
                  value={idx === 0 ? item.sessions : idx === 1 ? `${item.avgDuration}s` : item.iterations}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="performance" className="space-y-4">
            <TimeSeriesChart
              title="Response Time Percentiles"
              description="Bundle generation latency (p50, p95, p99)"
              data={syntheticData.performance}
              dataKeys={[
                { key: "p50", color: "#10b981", label: "p50" },
                { key: "p95", color: "#f59e0b", label: "p95" },
                { key: "p99", color: "#ef4444", label: "p99" }
              ]}
              type="line"
              yAxisLabel="Seconds"
            />

            <div className="grid gap-4 md:grid-cols-2">
              <TimeSeriesChart
                title="Error Rate"
                description="Failed bundle generations over time"
                data={syntheticData.errorRate}
                dataKeys={[{ key: "value", color: "#ef4444", label: "Error %" }]}
                type="area"
              />
              <TimeSeriesChart
                title="Generation Time Trend"
                description="Average time to create a bundle"
                data={syntheticData.generationTime}
                dataKeys={[{ key: "value", color: "#3b82f6", label: "Time (s)" }]}
                type="line"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <MetricCard
                title="Avg Response Time"
                value={syntheticData.realTime.avgGenerationTime}
                suffix="s"
                change={-8.3}
              />
              <MetricCard
                title="Error Rate"
                value={syntheticData.realTime.errorRate}
                suffix="%"
                change={-12.5}
              />
              <MetricCard
                title="Uptime"
                value="99.8"
                suffix="%"
                change={0.2}
              />
            </div>
          </TabsContent>

          <TabsContent value="business" className="space-y-4">
            <TimeSeriesChart
              title="Revenue & Bundle Count"
              description="Daily revenue and number of bundles sold (logarithmic scale)"
              data={syntheticData.revenue}
              dataKeys={[
                { key: "revenue", color: "#10b981", label: "Revenue ($)" },
                { key: "bundles", color: "#3b82f6", label: "Bundles Sold" }
              ]}
              type="area"
              logarithmic={true}
            />

            <div className="grid gap-4 md:grid-cols-2">
              <BarChartCard
                title="Average Value by Occasion"
                description="Revenue per bundle by occasion type"
                data={syntheticData.occasionBreakdown}
                dataKey="avgValue"
                xAxisKey="occasion"
                color="#10b981"
              />
              <TimeSeriesChart
                title="User Engagement"
                description="Daily active sessions"
                data={syntheticData.engagement}
                dataKeys={[{ key: "sessions", color: "#8b5cf6", label: "Sessions" }]}
                type="area"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-4">
              <MetricCard
                title="Total Revenue (30d)"
                value="$458K"
                change={12.3}
              />
              <MetricCard
                title="Bundles Sold"
                value="3,592"
                change={8.7}
              />
              <MetricCard
                title="Conversion Rate"
                value="45"
                suffix="%"
                change={3.2}
              />
              <MetricCard
                title="Avg Order Value"
                value="$127.50"
                change={4.1}
              />
            </div>
          </TabsContent>

          <TabsContent value="trends" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <TrendCard trends={syntheticData.trendMomentum} />
              <StyleArchetypeTable archetypes={syntheticData.styleArchetypes} />
            </div>

            <KeywordCloud insights={syntheticData.visionModelInsights} />

            <TimeSeriesChart
              title="Trending Styles Over Time"
              description="Popularity of top style keywords in bundles"
              data={syntheticData.trendingStyles}
              dataKeys={[
                { key: "darkAcademia", color: "#8b5cf6", label: "Dark Academia" },
                { key: "cottageCore", color: "#10b981", label: "Cottage Core" },
                { key: "minimalist", color: "#3b82f6", label: "Minimalist" },
                { key: "gothic", color: "#6366f1", label: "Gothic" }
              ]}
              type="line"
            />

            <div className="grid gap-4 md:grid-cols-2">
              <BarChartCard
                title="Age Group Distribution"
                description="Bundle recipients by age range"
                data={syntheticData.recipientDemographics.ageGroups}
                dataKey="percentage"
                xAxisKey="range"
                color="#ec4899"
              />
              <BarChartCard
                title="Size Distribution"
                description="Most common sizes in bundles"
                data={syntheticData.recipientDemographics.sizeDistribution}
                dataKey="percentage"
                xAxisKey="size"
                color="#f59e0b"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <MetricCard
                title="Top Style Archetype"
                value="Dark Academia"
                icon={<TrendingUp className="h-4 w-4 text-muted-foreground" />}
              />
              <MetricCard
                title="Fastest Growing Trend"
                value="Y2K Revival"
                change={18.9}
                icon={<TrendingUp className="h-4 w-4 text-muted-foreground" />}
              />
              <MetricCard
                title="Vision Model Accuracy"
                value="86.2"
                suffix="%"
                change={2.3}
                icon={<Target className="h-4 w-4 text-muted-foreground" />}
              />
            </div>
          </TabsContent>

          <TabsContent value="pipelines" className="space-y-4">
            <PipelineStatus pipelines={syntheticData.dataPipelines} />

            <div className="grid gap-4 md:grid-cols-2">
              <DataFreshnessCard data={syntheticData.dataFreshness} />
              <PieChartCard
                title="Trend Source Attribution"
                description="Which platform discovers trends first"
                data={syntheticData.trendSourceAttribution}
                dataKey="firstToDiscover"
                nameKey="source"
              />
            </div>

            <TimeSeriesChart
              title="Pipeline Success Rate Over Time"
              description="Data collection success rate by platform"
              data={syntheticData.pipelinePerformance}
              dataKeys={[
                { key: "instagram", color: "#e4405f", label: "Instagram" },
                { key: "tiktok", color: "#000000", label: "TikTok" },
                { key: "pinterest", color: "#e60023", label: "Pinterest" },
                { key: "twitter", color: "#1da1f2", label: "Twitter/X" },
                { key: "reddit", color: "#ff4500", label: "Reddit" }
              ]}
              type="line"
              yAxisLabel="Success Rate (%)"
            />

            <div className="grid gap-4 md:grid-cols-2">
              <BarChartCard
                title="Total Trends Collected"
                description="Cumulative trends by platform"
                data={syntheticData.trendSourceAttribution}
                dataKey="trendsDiscovered"
                xAxisKey="source"
                color="#8b5cf6"
              />
              <BarChartCard
                title="First-to-Discover Rate"
                description="Percentage of trends discovered first"
                data={syntheticData.trendSourceAttribution}
                dataKey="percentage"
                xAxisKey="source"
                color="#10b981"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-4">
              <MetricCard
                title="Total Data Points (24h)"
                value={syntheticData.dataPipelines.reduce((sum, p) => sum + p.dataPoints24h, 0).toLocaleString()}
                icon={<Activity className="h-4 w-4 text-muted-foreground" />}
              />
              <MetricCard
                title="Avg Success Rate"
                value={(syntheticData.dataPipelines.reduce((sum, p) => sum + p.successRate, 0) / syntheticData.dataPipelines.length).toFixed(1)}
                suffix="%"
                change={1.2}
                icon={<TrendingUp className="h-4 w-4 text-muted-foreground" />}
              />
              <MetricCard
                title="Active Pipelines"
                value={syntheticData.dataPipelines.filter(p => p.status === 'healthy').length}
                suffix={`/${syntheticData.dataPipelines.length}`}
                icon={<Target className="h-4 w-4 text-muted-foreground" />}
              />
              <MetricCard
                title="Total Errors (24h)"
                value={syntheticData.dataPipelines.reduce((sum, p) => sum + p.errorCount, 0)}
                change={-15.3}
                icon={<AlertCircle className="h-4 w-4 text-muted-foreground" />}
              />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
