import { useEffect, useState } from "react";
import { Users, Clock, BarChart3, UserPlus } from "lucide-react";
import { Toaster, toast } from "@/components/ui/sonner";
import { api } from "@/lib/api-client";
import { DashboardHeader } from "@/components/DashboardHeader";
import { StatCard } from "@/components/StatCard";
import { VisitorsChart } from "@/components/VisitorsChart";
import { TopPagesTable } from "@/components/TopPagesTable";
import type { AnalyticsOverview, TimeSeriesDataPoint, PageVisitData } from "@shared/types";
export function HomePage() {
  const [overviewData, setOverviewData] = useState<AnalyticsOverview | null>(null);
  const [visitorData, setVisitorData] = useState<TimeSeriesDataPoint[]>([]);
  const [topPagesData, setTopPagesData] = useState<PageVisitData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    async function fetchData() {
      try {
        setIsLoading(true);
        const [overview, visitors, topPages] = await Promise.all([
          api<AnalyticsOverview>("/api/stats/overview"),
          api<TimeSeriesDataPoint[]>("/api/stats/visitors"),
          api<PageVisitData[]>("/api/stats/top-pages"),
        ]);
        setOverviewData(overview);
        setVisitorData(visitors);
        setTopPagesData(topPages);
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
        toast.error("Failed to load dashboard data. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, []);
  return (
    <div className="min-h-screen bg-muted/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8 md:py-10 lg:py-12">
          <DashboardHeader />
          <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              data={overviewData?.totalVisitors!}
              icon={<Users className="h-5 w-5" />}
              isLoading={isLoading}
            />
            <StatCard
              data={overviewData?.averageTime!}
              icon={<Clock className="h-5 w-5" />}
              isLoading={isLoading}
            />
            <StatCard
              data={overviewData?.bounceRate!}
              icon={<BarChart3 className="h-5 w-5" />}
              isLoading={isLoading}
            />
            <StatCard
              data={overviewData?.newVisitors!}
              icon={<UserPlus className="h-5 w-5" />}
              isLoading={isLoading}
            />
            <VisitorsChart data={visitorData} isLoading={isLoading} />
            <TopPagesTable data={topPagesData} isLoading={isLoading} />
            {/* Placeholder for another chart/table */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Coming Soon</CardTitle>
                <CardDescription>More analytics are on the way.</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-center h-64">
                <p className="text-muted-foreground">Stay tuned for updates!</p>
              </CardContent>
            </Card>
          </main>
        </div>
      </div>
      <Toaster richColors closeButton />
      <footer className="py-6 text-center text-sm text-muted-foreground">
        Built with ❤️ at Cloudflare
      </footer>
    </div>
  );
}
// A simple card component to be used as a placeholder
function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={`bg-card text-card-foreground border rounded-lg shadow-sm ${className}`}>{children}</div>;
}
function CardHeader({ children }: { children: React.ReactNode }) {
  return <div className="p-6 pb-2">{children}</div>;
}
function CardTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="font-semibold tracking-tight text-lg">{children}</h3>;
}
function CardDescription({ children }: { children: React.ReactNode }) {
  return <p className="text-sm text-muted-foreground mt-1">{children}</p>;
}
function CardContent({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={`p-6 pt-0 ${className}`}>{children}</div>;
}