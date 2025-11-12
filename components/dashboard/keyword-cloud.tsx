import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface VisionInsight {
  keyword: string;
  frequency: number;
  confidence: number;
  growth: number;
}

interface KeywordCloudProps {
  insights: VisionInsight[];
}

export function KeywordCloud({ insights }: KeywordCloudProps) {
  // Sort by frequency and take top items
  const sortedInsights = [...insights].sort((a, b) => b.frequency - a.frequency);
  const maxFrequency = sortedInsights[0]?.frequency || 1;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Vision Model Style Keywords</CardTitle>
        <CardDescription>AI-detected style keywords from recipient images</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-3">
          {sortedInsights.map((insight) => {
            const size = Math.max(12, Math.min(24, (insight.frequency / maxFrequency) * 20 + 12));
            const isGrowing = insight.growth > 5;
            const isShrinking = insight.growth < -2;
            
            return (
              <div
                key={insight.keyword}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 transition-all hover:scale-105 ${
                  isGrowing 
                    ? 'bg-green-50 border-green-300 text-green-700' 
                    : isShrinking 
                    ? 'bg-red-50 border-red-300 text-red-700'
                    : 'bg-blue-50 border-blue-300 text-blue-700'
                }`}
                style={{ fontSize: `${size}px` }}
              >
                <span className="font-semibold">{insight.keyword}</span>
                <span className="text-xs opacity-70">
                  {insight.frequency}
                </span>
                {isGrowing && (
                  <span className="text-xs font-bold">↑{insight.growth.toFixed(0)}%</span>
                )}
                {isShrinking && (
                  <span className="text-xs font-bold">↓{Math.abs(insight.growth).toFixed(0)}%</span>
                )}
              </div>
            );
          })}
        </div>
        <div className="mt-4 pt-4 border-t text-xs text-muted-foreground">
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-300"></div>
              <span>Growing trends</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-300"></div>
              <span>Stable</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-300"></div>
              <span>Declining</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
