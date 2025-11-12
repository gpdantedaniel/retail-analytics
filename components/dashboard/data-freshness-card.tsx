import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Droplets, AlertCircle } from "lucide-react";

interface DataFreshness {
  source: string;
  avgAge: number;
  p95Age: number;
  staleness: 'fresh' | 'stale' | 'expired';
}

interface DataFreshnessCardProps {
  data: DataFreshness[];
}

export function DataFreshnessCard({ data }: DataFreshnessCardProps) {
  const getStalenessColor = (staleness: string) => {
    switch (staleness) {
      case 'fresh':
        return 'text-green-600';
      case 'stale':
        return 'text-yellow-600';
      case 'expired':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getStalenessIcon = (staleness: string) => {
    switch (staleness) {
      case 'fresh':
        return <Droplets className="h-4 w-4 text-green-500" />;
      case 'stale':
      case 'expired':
        return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      default:
        return null;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Data Freshness</CardTitle>
        <CardDescription>Average age of trend data by source (in hours)</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {data.map((item) => (
            <div key={item.source} className="flex items-center justify-between py-2 border-b last:border-0">
              <div className="flex items-center gap-3">
                {getStalenessIcon(item.staleness)}
                <span className="font-medium">{item.source}</span>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <div className="text-right">
                  <div className="text-muted-foreground text-xs">Avg Age</div>
                  <div className={`font-semibold ${getStalenessColor(item.staleness)}`}>
                    {item.avgAge.toFixed(1)}h
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-muted-foreground text-xs">p95 Age</div>
                  <div className="font-semibold text-muted-foreground">
                    {item.p95Age.toFixed(1)}h
                  </div>
                </div>
                <div className="text-right min-w-[60px]">
                  <span className={`text-xs font-medium uppercase ${getStalenessColor(item.staleness)}`}>
                    {item.staleness}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t text-xs text-muted-foreground">
          <p>Fresh: {'<'}10h | Stale: 10-24h | Expired: {'>'}24h</p>
        </div>
      </CardContent>
    </Card>
  );
}
