
export interface User {
  id: string;
  name: string;
  email: string;
  profilePic: string;
}

export interface FeedImage {
  id: string;
  url: string;
  title: string;
  author: string;
  tags: string[];
}

export interface Board {
  id: string;
  userId: string;
  title: string;
  coverImage: string;
  createdAt: string;
  items: CanvasItem[];
}

export type ItemType = 'image' | 'note' | 'ai_image';

export interface CanvasItem {
  id: string;
  boardId: string;
  type: ItemType;
  position: { x: number; y: number };
  size: { width: number; height: number };
  data: {
    url?: string;
    content?: string;
    prompt?: string;
  };
}

export interface AIMessage {
    role: 'user' | 'model';
    content: string;
    image?: string;
}
