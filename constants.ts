
import { Stream, User, Category, Gift } from './types';

export const CATEGORIES: Category[] = ['Gaming', 'Music', 'Talk Shows', 'Education', 'Entertainment'];

export const SAMPLE_USERS: User[] = [
  {
    id: 'u1',
    name: 'GamerPro',
    email: 'gamer@example.com',
    avatar: 'https://picsum.photos/seed/gamer/100/100',
    bio: 'Professional gamer streaming daily!',
    followers: 12500,
    following: 200,
    streams: [],
    isOnline: true,
    isAdmin: false
  },
  {
    id: 'u2',
    name: 'MusicMaestro',
    email: 'music@example.com',
    avatar: 'https://picsum.photos/seed/music/100/100',
    bio: 'Live music sessions every evening',
    followers: 8900,
    following: 150,
    streams: [],
    isOnline: false,
    isAdmin: false
  },
  {
    id: 'u3',
    name: 'TalkShowHost',
    email: 'talk@example.com',
    avatar: 'https://picsum.photos/seed/talk/100/100',
    bio: 'Engaging conversations with interesting people',
    followers: 15600,
    following: 300,
    streams: [],
    isOnline: true,
    isAdmin: false
  }
];

export const INITIAL_STREAMS: Stream[] = [
  {
    id: 's1',
    title: 'Epic Gaming Session - Level Up!',
    description: 'Join me for an intense gaming session with the latest releases.',
    streamer: SAMPLE_USERS[0],
    category: 'Gaming',
    thumbnail: 'https://picsum.photos/seed/game1/600/400',
    isLive: true,
    viewers: 2340,
    startedAt: new Date().toISOString(),
    tags: ['gaming', 'action', 'live'],
    chatMessages: []
  },
  {
    id: 's2',
    title: 'Acoustic Guitar Live',
    description: 'Relaxing acoustic guitar performance with original compositions.',
    streamer: SAMPLE_USERS[1],
    category: 'Music',
    thumbnail: 'https://picsum.photos/seed/music1/600/400',
    isLive: false,
    viewers: 890,
    startedAt: new Date(Date.now() - 3600000).toISOString(),
    tags: ['music', 'acoustic', 'guitar'],
    chatMessages: []
  },
  {
    id: 's3',
    title: 'Tech Talk: Future of AI',
    description: 'Discussing the latest developments in artificial intelligence.',
    streamer: SAMPLE_USERS[2],
    category: 'Talk Shows',
    thumbnail: 'https://picsum.photos/seed/talk1/600/400',
    isLive: true,
    viewers: 5670,
    startedAt: new Date().toISOString(),
    tags: ['tech', 'ai', 'discussion'],
    chatMessages: []
  },
  {
    id: 's4',
    title: 'Cooking Masterclass',
    description: 'Learn to cook gourmet meals from scratch.',
    streamer: SAMPLE_USERS[0],
    category: 'Education',
    thumbnail: 'https://picsum.photos/seed/cook/600/400',
    isLive: false,
    viewers: 1200,
    startedAt: new Date(Date.now() - 7200000).toISOString(),
    tags: ['cooking', 'education', 'tutorial'],
    chatMessages: []
  },
  {
    id: 's5',
    title: 'Comedy Night Special',
    description: 'Stand-up comedy and funny stories to brighten your day.',
    streamer: SAMPLE_USERS[2],
    category: 'Entertainment',
    thumbnail: 'https://picsum.photos/seed/comedy/600/400',
    isLive: true,
    viewers: 8900,
    startedAt: new Date().toISOString(),
    tags: ['comedy', 'fun', 'entertainment'],
    chatMessages: []
  }
];

export const VIRTUAL_GIFTS: Gift[] = [
  {
    id: 'g1',
    name: 'Heart',
    icon: '❤️',
    value: 5,
    animation: 'bounce'
  },
  {
    id: 'g2',
    name: 'Rose',
    icon: '🌹',
    value: 10,
    animation: 'spin'
  },
  {
    id: 'g3',
    name: 'Diamond',
    icon: '💎',
    value: 50,
    animation: 'shine'
  },
  {
    id: 'g4',
    name: 'Rocket',
    icon: '🚀',
    value: 100,
    animation: 'fly'
  }
];
