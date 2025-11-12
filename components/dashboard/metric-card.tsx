import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpIcon, ArrowDownIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: number;
  suffix?: string;
  icon?: React.ReactNode;
}

export function MetricCard({ title, value, change, suffix, icon }: MetricCardProps) {
  const isPositive = change && change > 0;
  const isNegative = change && change < 0;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">
          {value}{suffix}
        </div>
        {change !== undefined && (
          <p className="text-xs text-muted-foreground flex items-center mt-1">
            {isPositive && <ArrowUpIcon className="h-4 w-4 text-green-500 mr-1" />}
            {isNegative && <ArrowDownIcon className="h-4 w-4 text-red-500 mr-1" />}
            <span className={isPositive ? "text-green-500" : isNegative ? "text-red-500" : ""}>
              {Math.abs(change)}%
            </span>
            <span className="ml-1">from last period</span>
          </p>
        )}
      </CardContent>
    </Card>
  );
}
