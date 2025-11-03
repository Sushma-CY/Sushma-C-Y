
export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  image?: string; // base64 data URL for display
  isError?: boolean;
}