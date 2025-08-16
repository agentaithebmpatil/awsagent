
export enum MessageAuthor {
  USER = 'user',
  MODEL = 'model',
}

export interface ChatMessage {
  id: string;
  author: MessageAuthor;
  content: string;
}
