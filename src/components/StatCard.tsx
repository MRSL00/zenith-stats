import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { ArrowUpRight, ArrowDownRight, Users, Clock, BarChart } from "lucide-react";
import type { StatCardData } from "@shared/types";
interface StatCardProps {
  data: StatCardData;
  icon: React.ReactNode;
  isLoading: boolean;
}
export function StatCard({ data, icon, isLoading }: StatCardProps) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-6 w-6" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-8 w-24 mt-1" />
          <Skeleton className="h-4 w-40 mt-2" />
        </CardContent>
      </Card>
    );
  }
  const { title, value, change, changeType } = data;
  const isIncrease = changeType === 'increase';
  return (
    <Card className="transition-all duration-200 hover:shadow-md hover:-translate-y-1">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className="text-muted-foreground">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">{value}</div>
        <p className="text-xs text-muted-foreground">
          <span
            className={cn(
              "font-semibold",
              isIncrease ? "text-green-600" : "text-red-600"
            )}
          >
            {change}
          </span>{" "}
          from last month
        </p>
      </CardContent>
    </Card>
  );
}