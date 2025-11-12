import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, AlertTriangle, XCircle, Clock, TrendingUp } from "lucide-react";

interface Pipeline {
  source: string;
  status: 'healthy' | 'degraded' | 'down';
  lastSync: string;
  lastSyncTimestamp: string;
  trendsCollected: number;
  successRate: number;
  avgLatency: number;
  dataPoints24h: number;
  errorCount: number;
  nextScheduledSync: string;
}

interface PipelineStatusProps {
  pipelines: Pipeline[];
}

export function PipelineStatus({ pipelines }: PipelineStatusProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy':
        return <CheckCircle2 className="h-5 w-5 text-green-500" />;
      case 'degraded':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'down':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
        return 'bg-green-50 border-green-200';
      case 'degraded':
        return 'bg-yellow-50 border-yellow-200';
      case 'down':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Data Pipeline Status</CardTitle>
        <CardDescription>Real-time health monitoring of trend data sources</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {pipelines.map((pipeline) => (
            <div
              key={pipeline.source}
              className={`p-4 rounded-lg border-2 ${getStatusColor(pipeline.status)}`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  {getStatusIcon(pipeline.status)}
                  <div>
                    <h4 className="font-semibold text-lg">{pipeline.source}</h4>
                    <p className="text-sm text-muted-foreground">
                      Last sync: {pipeline.lastSync}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium">
                    {pipeline.successRate}% success
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {pipeline.avgLatency}s latency
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 text-sm">
                <div>
                  <div className="text-muted-foreground text-xs">Trends Collected</div>
                  <div className="font-semibold">{pipeline.trendsCollected.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-muted-foreground text-xs">24h Data Points</div>
                  <div className="font-semibold">{pipeline.dataPoints24h.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-muted-foreground text-xs">Errors (24h)</div>
                  <div className={`font-semibold ${pipeline.errorCount > 20 ? 'text-red-500' : ''}`}>
                    {pipeline.errorCount}
                  </div>
                </div>
                <div>
                  <div className="text-muted-foreground text-xs flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    Next Sync
                  </div>
                  <div className="font-semibold">{pipeline.nextScheduledSync}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span className="text-muted-foreground">
                  {pipelines.filter(p => p.status === 'healthy').length} Healthy
                </span>
              </div>
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-yellow-500" />
                <span className="text-muted-foreground">
                  {pipelines.filter(p => p.status === 'degraded').length} Degraded
                </span>
              </div>
              <div className="flex items-center gap-2">
                <XCircle className="h-4 w-4 text-red-500" />
                <span className="text-muted-foreground">
                  {pipelines.filter(p => p.status === 'down').length} Down
                </span>
              </div>
            </div>
            <div className="text-muted-foreground">
              Total: {pipelines.reduce((sum, p) => sum + p.dataPoints24h, 0).toLocaleString()} data points/24h
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
