
import { User, Board, FeedImage, CanvasItem } from '../types';

export const mockUser: User = {
  id: 'user-1',
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  profilePic: 'https://picsum.photos/seed/user1/100/100',
};

const mockItems: CanvasItem[] = [
  {
    id: 'item-1',
    boardId: 'board-1',
    type: 'image',
    position: { x: 100, y: 150 },
    size: { width: 300, height: 450 },
    data: { url: 'https://picsum.photos/seed/picsum1/300/450' },
  },
  {
    id: 'item-2',
    boardId: 'board-1',
    type: 'note',
    position: { x: 450, y: 200 },
    size: { width: 250, height: 150 },
    data: { content: 'This is the central theme. Focus on minimalism and clean lines.' },
  },
    {
    id: 'item-3',
    boardId: 'board-1',
    type: 'image',
    position: { x: 480, y: 400 },
    size: { width: 400, height: 250 },
    data: { url: 'https://picsum.photos/seed/picsum2/400/250' },
  },
];

export const mockBoards: Board[] = [
  {
    id: 'board-1',
    userId: 'user-1',
    title: 'Architectural Dreams',
    coverImage: 'https://picsum.photos/seed/board1/400/300',
    createdAt: new Date().toISOString(),
    items: mockItems,
  },
  {
    id: 'board-2',
    userId: 'user-1',
    title: 'Product UI/UX',
    coverImage: 'https://picsum.photos/seed/board2/400/300',
    createdAt: new Date().toISOString(),
    items: [],
  },
  {
    id: 'board-3',
    userId: 'user-1',
    title: 'Fashion Concepts',
    coverImage: 'https://picsum.photos/seed/board3/400/300',
    createdAt: new Date().toISOString(),
    items: [],
  },
    {
    id: 'board-4',
    userId: 'user-1',
    title: 'Nature Photography',
    coverImage: 'https://picsum.photos/seed/board4/400/300',
    createdAt: new Date().toISOString(),
    items: [],
  },
];

export const mockFeedImages: FeedImage[] = Array.from({ length: 20 }, (_, i) => ({
  id: `feed-${i + 1}`,
  url: `https://picsum.photos/seed/feed${i}/500/${Math.floor(Math.random() * (800 - 400 + 1) + 400)}`,
  title: `Inspiration ${i + 1}`,
  author: 'Creative Artist',
  tags: [['Design', 'Tech', 'Fashion', 'Architecture'][i % 4]],
}));
