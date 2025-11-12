import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface StyleArchetype {
  archetype: string;
  bundleCount: number;
  acceptanceRate: number;
  avgValue: number;
  trending: 'up' | 'down' | 'stable';
}

interface StyleArchetypeTableProps {
  archetypes: StyleArchetype[];
}

export function StyleArchetypeTable({ archetypes }: StyleArchetypeTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Style Archetypes Performance</CardTitle>
        <CardDescription>Bundle performance by recipient style profile</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-2 font-medium text-sm">Archetype</th>
                <th className="text-right py-3 px-2 font-medium text-sm">Bundles</th>
                <th className="text-right py-3 px-2 font-medium text-sm">Acceptance</th>
                <th className="text-right py-3 px-2 font-medium text-sm">Avg Value</th>
                <th className="text-center py-3 px-2 font-medium text-sm">Trend</th>
              </tr>
            </thead>
            <tbody>
              {archetypes.map((archetype) => (
                <tr key={archetype.archetype} className="border-b last:border-0 hover:bg-muted/50">
                  <td className="py-3 px-2 font-medium">{archetype.archetype}</td>
                  <td className="py-3 px-2 text-right text-muted-foreground">
                    {archetype.bundleCount.toLocaleString()}
                  </td>
                  <td className="py-3 px-2 text-right">
                    <span className={archetype.acceptanceRate > 70 ? 'text-green-600 font-medium' : ''}>
                      {archetype.acceptanceRate}%
                    </span>
                  </td>
                  <td className="py-3 px-2 text-right text-muted-foreground">
                    ${archetype.avgValue}
                  </td>
                  <td className="py-3 px-2 text-center">
                    {archetype.trending === 'up' && (
                      <TrendingUp className="h-4 w-4 text-green-500 inline" />
                    )}
                    {archetype.trending === 'down' && (
                      <TrendingDown className="h-4 w-4 text-red-500 inline" />
                    )}
                    {archetype.trending === 'stable' && (
                      <Minus className="h-4 w-4 text-yellow-500 inline" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
