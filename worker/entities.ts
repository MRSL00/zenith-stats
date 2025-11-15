/**
 * Minimal real-world demo: One Durable Object instance per entity (User, ChatBoard), with Indexes for listing.
 */
import { IndexedEntity } from "./core-utils";
import type { User, Chat, ChatMessage, AnalyticsData } from "@shared/types";
import { MOCK_CHAT_MESSAGES, MOCK_CHATS, MOCK_USERS } from "@shared/mock-data";
import { subDays, format } from 'date-fns';
// USER ENTITY: one DO instance per user
export class UserEntity extends IndexedEntity<User> {
  static readonly entityName = "user";
  static readonly indexName = "users";
  static readonly initialState: User = { id: "", name: "" };
  static seedData = MOCK_USERS;
}
// CHAT BOARD ENTITY: one DO instance per chat board, stores its own messages
export type ChatBoardState = Chat & { messages: ChatMessage[] };
const SEED_CHAT_BOARDS: ChatBoardState[] = MOCK_CHATS.map(c => ({
  ...c,
  messages: MOCK_CHAT_MESSAGES.filter(m => m.chatId === c.id),
}));
export class ChatBoardEntity extends IndexedEntity<ChatBoardState> {
  static readonly entityName = "chat";
  static readonly indexName = "chats";
  static readonly initialState: ChatBoardState = { id: "", title: "", messages: [] };
  static seedData = SEED_CHAT_BOARDS;
  async listMessages(): Promise<ChatMessage[]> {
    const { messages } = await this.getState();
    return messages;
  }
  async sendMessage(userId: string, text: string): Promise<ChatMessage> {
    const msg: ChatMessage = { id: crypto.randomUUID(), chatId: this.id, userId, text, ts: Date.now() };
    await this.mutate(s => ({ ...s, messages: [...s.messages, msg] }));
    return msg;
  }
}
// ANALYTICS ENTITY
const today = new Date();
const MOCK_ANALYTICS_DATA: AnalyticsData = {
    id: 'default',
    overview: {
        totalVisitors: { title: 'Total Visitors', value: '12,402', change: '+12.5%', changeType: 'increase' },
        averageTime: { title: 'Avg. Time on Site', value: '2m 34s', change: '-2.1%', changeType: 'decrease' },
        bounceRate: { title: 'Bounce Rate', value: '45.8%', change: '+5.3%', changeType: 'increase' },
        newVisitors: { title: 'New Visitors', value: '3,120', change: '+8.2%', changeType: 'increase' },
    },
    visitorTrend: Array.from({ length: 30 }).map((_, i) => {
        const date = subDays(today, 29 - i);
        return {
            date: format(date, 'MMM d'),
            visitors: Math.floor(Math.random() * (2000 - 500 + 1) + 500),
        };
    }),
    topPages: [
        { path: '/', views: 4820, totalViews: 12402 },
        { path: '/pricing', views: 2190, totalViews: 12402 },
        { path: '/features', views: 1840, totalViews: 12402 },
        { path: '/blog/new-release', views: 980, totalViews: 12402 },
        { path: '/contact', views: 540, totalViews: 12402 },
    ],
};
export class AnalyticsEntity extends IndexedEntity<AnalyticsData> {
    static readonly entityName = "analytics";
    static readonly indexName = "analytics-data";
    static readonly initialState: AnalyticsData = {
        id: 'default',
        overview: {
            totalVisitors: { title: 'Total Visitors', value: '0', change: '0%', changeType: 'increase' },
            averageTime: { title: 'Avg. Time on Site', value: '0m 0s', change: '0%', changeType: 'increase' },
            bounceRate: { title: 'Bounce Rate', value: '0%', change: '0%', changeType: 'increase' },
            newVisitors: { title: 'New Visitors', value: '0', change: '0%', changeType: 'increase' },
        },
        visitorTrend: [],
        topPages: [],
    };
    static seedData = [MOCK_ANALYTICS_DATA];
}