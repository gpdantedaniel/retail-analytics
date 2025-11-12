import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface TrendItem {
  trend: string;
  momentum: number;
  weeklyGrowth: number;
  bundlesInfluenced: number;
}

interface TrendCardProps {
  trends: TrendItem[];
}

export function TrendCard({ trends }: TrendCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Hottest Trends</CardTitle>
        <CardDescription>Style trends with highest momentum and growth</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {trends.map((trend, index) => {
            const isGrowing = trend.weeklyGrowth > 5;
            const isStable = trend.weeklyGrowth >= -2 && trend.weeklyGrowth <= 5;
            
            return (
              <div key={trend.trend} className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-bold text-sm">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">{trend.trend}</div>
                    <div className="text-xs text-muted-foreground">
                      {trend.bundlesInfluenced.toLocaleString()} bundles influenced
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-sm font-semibold">
                      Momentum: {trend.momentum}
                    </div>
                    <div className={`text-xs flex items-center justify-end gap-1 ${
                      isGrowing ? 'text-green-500' : isStable ? 'text-yellow-500' : 'text-red-500'
                    }`}>
                      {isGrowing && <TrendingUp className="h-3 w-3" />}
                      {isStable && <Minus className="h-3 w-3" />}
                      {!isGrowing && !isStable && <TrendingDown className="h-3 w-3" />}
                      {trend.weeklyGrowth > 0 ? '+' : ''}{trend.weeklyGrowth.toFixed(1)}%
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
