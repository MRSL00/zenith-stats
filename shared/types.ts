export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
// Minimal real-world chat example types (shared by frontend and worker)
export interface User {
  id: string;
  name: string;
}
export interface Chat {
  id: string;
  title: string;
}
export interface ChatMessage {
  id: string;
  chatId: string;
  userId: string;
  text: string;
  ts: number; // epoch millis
}
// Zenith Stats Types
export interface StatCardData {
  title: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease';
}
export interface TimeSeriesDataPoint {
  date: string; // "YYYY-MM-DD"
  visitors: number;
}
export interface PageVisitData {
  path: string;
  views: number;
  totalViews: number;
}
export interface AnalyticsOverview {
  totalVisitors: StatCardData;
  averageTime: StatCardData;
  bounceRate: StatCardData;
  newVisitors: StatCardDatanew;
}
export interface DashboardData {
  overview: AnalyticsOverview;
  visitorTrend: TimeSeriesDataPoint[];
  topPages: PageVisitData[];
}
export interface AnalyticsData {
  id: string; // Should be a date string like '2024-01-01'
  overview: AnalyticsOverview;
  visitorTrend: TimeSeriesDataPoint[];
  topPages: PageVisitData[];
}