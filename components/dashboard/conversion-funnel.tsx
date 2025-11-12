import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface FunnelStage {
  stage: string;
  users: number;
  percentage: number;
}

interface ConversionFunnelProps {
  data: FunnelStage[];
}

export function ConversionFunnel({ data }: ConversionFunnelProps) {
  const maxUsers = data[0]?.users || 1;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Conversion Funnel</CardTitle>
        <CardDescription>User journey through the bundling process</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {data.map((stage, index) => {
            const width = (stage.users / maxUsers) * 100;
            const dropoff = index > 0 ? data[index - 1].users - stage.users : 0;
            const dropoffRate = index > 0 ? ((dropoff / data[index - 1].users) * 100).toFixed(1) : 0;

            return (
              <div key={stage.stage} className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-medium">{stage.stage}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-muted-foreground">
                      {stage.users.toLocaleString()} users
                    </span>
                    <span className="font-semibold">{stage.percentage}%</span>
                  </div>
                </div>
                <div className="relative h-8 bg-muted rounded-md overflow-hidden">
                  <div
                    className="absolute h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-500 flex items-center justify-end pr-3"
                    style={{ width: `${width}%` }}
                  >
                    <span className="text-xs text-white font-medium">
                      {stage.percentage}%
                    </span>
                  </div>
                </div>
                {index > 0 && dropoff > 0 && (
                  <p className="text-xs text-red-500">
                    ↓ {dropoff.toLocaleString()} users dropped ({dropoffRate}%)
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
