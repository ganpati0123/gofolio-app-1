// CreatorX Ultra Pro - Constants

import { ThemeColors, Creator, Video, VideoComment, Notification, Hashtag, Challenge, TrendingCreator, AudioTrack, Filter, BrandDeal, Transaction, AISuggestion, AIChatMessage } from '../types';

// ==================== THEME COLORS ====================
export const LightTheme: ThemeColors = {
  primary: '#FF2D55',
  secondary: '#5856D6',
  background: '#FFFFFF',
  surface: '#F2F2F7',
  text: '#000000',
  textSecondary: '#8E8E93',
  border: '#E5E5EA',
  error: '#FF3B30',
  success: '#34C759',
  warning: '#FF9500',
  gradient: ['#FF2D55', '#FF9500'],
};

export const DarkTheme: ThemeColors = {
  primary: '#FF375F',
  secondary: '#5E5CE6',
  background: '#000000',
  surface: '#1C1C1E',
  text: '#FFFFFF',
  textSecondary: '#8E8E93',
  border: '#38383A',
  error: '#FF453A',
  success: '#30D158',
  warning: '#FFD60A',
  gradient: ['#FF375F', '#FF9C0A'],
};

// ==================== GRADIENTS ====================
export const PrimaryGradient = ['#FF2D55', '#FF9500'];
export const SecondaryGradient = ['#5856D6', '#AF52DE'];
export const SuccessGradient = ['#34C759', '#30D158'];
export const PremiumGradient = ['#FFD700', '#FFA500'];
export const GlassmorphismGradient = ['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.05)'];
export const NeumorphismLight = ['#E5E5EA', '#FFFFFF'];
export const NeumorphismDark = ['#1C1C1E', '#2C2C2E'];

// ==================== ANIMATION CONFIG ====================
export const AnimationConfig = {
  fast: 150,
  normal: 300,
  slow: 500,
  spring: {
    damping: 15,
    stiffness: 150,
    mass: 1,
  },
};

// ==================== LAYOUT CONSTANTS ====================
export const LayoutConstants = {
  screenPadding: 16,
  cardPadding: 12,
  borderRadius: {
    small: 8,
    medium: 12,
    large: 16,
    xlarge: 24,
    round: 9999,
  },
  tabBarHeight: 84,
  headerHeight: 56,
  bottomSheetSnapPoints: ['25%', '50%', '90%'],
};

// ==================== MOCK CREATORS ====================
export const mockCreators: Creator[] = [
  {
    id: '1',
    username: 'starcreator',
    displayName: 'Star Creator',
    avatar: 'https://picsum.photos/seed/creator1/200',
    bio: '✨ Creating magic daily | 10M+ followers',
    verified: true,
    followers: 12500000,
    following: 450,
    likes: 85000000,
    videos: 890,
    isFollowing: false,
    isBlocked: false,
    links: [
      { id: '1', type: 'instagram', url: 'https://instagram.com', displayName: '@starcreator' },
      { id: '2', type: 'youtube', url: 'https://youtube.com', displayName: 'Star Creator' },
    ],
    joinedAt: new Date('2022-01-15'),
  },
  {
    id: '2',
    username: 'dancequeen',
    displayName: 'Dance Queen',
    avatar: 'https://picsum.photos/seed/creator2/200',
    bio: '💃 Dance is life | TikTok Top Creator',
    verified: true,
    followers: 8900000,
    following: 320,
    likes: 45000000,
    videos: 456,
    isFollowing: true,
    isBlocked: false,
    links: [{ id: '1', type: 'instagram', url: 'https://instagram.com', displayName: '@dancequeen' }],
    joinedAt: new Date('2022-03-20'),
  },
  {
    id: '3',
    username: 'comedyking',
    displayName: 'Comedy King',
    avatar: 'https://picsum.photos/seed/creator3/200',
    bio: '😂 Making you laugh since 2020',
    verified: true,
    followers: 15600000,
    following: 890,
    likes: 125000000,
    videos: 1234,
    isFollowing: false,
    isBlocked: false,
    joinedAt: new Date('2020-06-10'),
  },
  {
    id: '4',
    username: 'fitnessguru',
    displayName: 'Fitness Guru',
    avatar: 'https://picsum.photos/seed/creator4/200',
    bio: '💪 Transform your body | Certified Trainer',
    verified: true,
    followers: 5200000,
    following: 180,
    likes: 28000000,
    videos: 567,
    isFollowing: true,
    isBlocked: false,
    links: [{ id: '1', type: 'youtube', url: 'https://youtube.com', displayName: 'Fitness Guru' }],
    joinedAt: new Date('2021-08-05'),
  },
  {
    id: '5',
    username: 'foodieland',
    displayName: 'Foodie Land',
    avatar: 'https://picsum.photos/seed/creator5/200',
    bio: '🍕 Food critic & chef | Taste the magic',
    verified: false,
    followers: 2100000,
    following: 567,
    likes: 15000000,
    videos: 345,
    isFollowing: false,
    isBlocked: false,
    joinedAt: new Date('2022-05-12'),
  },
  {
    id: '6',
    username: 'travelmate',
    displayName: 'Travel Mate',
    avatar: 'https://picsum.photos/seed/creator6/200',
    bio: '✈️ World traveler | 50 countries',
    verified: true,
    followers: 7800000,
    following: 234,
    likes: 56000000,
    videos: 678,
    isFollowing: false,
    isBlocked: false,
    links: [{ id: '1', type: 'instagram', url: 'https://instagram.com', displayName: '@travelmate' }],
    joinedAt: new Date('2021-02-28'),
  },
  {
    id: '7',
    username: 'artsyannie',
    displayName: 'Artsy Annie',
    avatar: 'https://picsum.photos/seed/creator7/200',
    bio: '🎨 Digital artist | Creating dreams',
    verified: false,
    followers: 890000,
    following: 123,
    likes: 4500000,
    videos: 234,
    isFollowing: true,
    isBlocked: false,
    joinedAt: new Date('2022-09-15'),
  },
  {
    id: '8',
    username: 'musicmaven',
    displayName: 'Music Maven',
    avatar: 'https://picsum.photos/seed/creator8/200',
    bio: '🎵 Music producer | Behind the decks',
    verified: true,
    followers: 3400000,
    following: 456,
    likes: 22000000,
    videos: 456,
    isFollowing: false,
    isBlocked: false,
    joinedAt: new Date('2021-11-20'),
  },
  {
    id: '9',
    username: 'beautybliss',
    displayName: 'Beauty Bliss',
    avatar: 'https://picsum.photos/seed/creator9/200',
    bio: '💄 Makeup tutorials | Skincare tips',
    verified: true,
    followers: 6800000,
    following: 345,
    likes: 45000000,
    videos: 567,
    isFollowing: false,
    isBlocked: false,
    links: [
      { id: '1', type: 'instagram', url: 'https://instagram.com', displayName: '@beautybliss' },
      { id: '2', type: 'youtube', url: 'https://youtube.com', displayName: 'Beauty Bliss' },
    ],
    joinedAt: new Date('2021-04-10'),
  },
  {
    id: '10',
    username: 'gamingpro',
    displayName: 'Gaming Pro',
    avatar: 'https://picsum.photos/seed/creator10/200',
    bio: '🎮 Pro gamer | Stream daily',
    verified: true,
    followers: 9200000,
    following: 567,
    likes: 78000000,
    videos: 890,
    isFollowing: true,
    isBlocked: false,
    joinedAt: new Date('2020-12-01'),
  },
];

export const currentUser: Creator = {
  id: 'current',
  username: 'creatorxultra',
  displayName: 'You',
  avatar: 'https://picsum.photos/seed/currentuser/200',
  bio: '✨ CreatorX Ultra Pro User',
  verified: false,
  followers: 1250,
  following: 345,
  likes: 8500,
  videos: 25,
  isFollowing: false,
  isBlocked: false,
  joinedAt: new Date('2024-01-01'),
};

// ==================== MOCK VIDEOS ====================
export const mockVideos: Video[] = Array.from({ length: 50 }, (_, i) => ({
  id: `video_${i + 1}`,
  uri: `https://example.com/videos/video_${i + 1}.mp4`,
  thumbnail: `https://picsum.photos/seed/video${i + 1}/720/1280`,
  duration: 15 + Math.floor(Math.random() * 45),
  caption: `Amazing video #${i + 1}! Check this out 🔥 #fyp #viral #trending`,
  hashtags: ['fyp', 'viral', 'trending', 'cool', 'amazing'].slice(0, Math.floor(Math.random() * 4) + 1),
  mentions: [],
  musicId: `music_${(i % 20) + 1}`,
  likes: Math.floor(Math.random() * 1000000),
  comments: Math.floor(Math.random() * 50000),
  shares: Math.floor(Math.random() * 10000),
  views: Math.floor(Math.random() * 5000000),
  createdAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
  creator: mockCreators[i % mockCreators.length],
  isLiked: Math.random() > 0.7,
  isBookmarked: Math.random() > 0.8,
}));

// ==================== MOCK COMMENTS ====================
export const mockComments: VideoComment[] = Array.from({ length: 100 }, (_, i) => ({
  id: `comment_${i + 1}`,
  text: [
    '🔥 Absolutely amazing! 🔥',
    'This is so good! 🎉',
    'Where is this? Need to visit!',
    'My new favorite creator!',
    'This made my day 😂',
    'Teach me your ways! 🙏',
    'Underrated content right here',
    'Why is this not viral?!',
    'The quality is insane 🔥',
    'I can watch this forever',
  ][Math.floor(Math.random() * 10)],
  userId: mockCreators[i % mockCreators.length].id,
  videoId: `video_${(i % 10) + 1}`,
  parentId: i > 10 ? `comment_${Math.floor(Math.random() * 10) + 1}` : undefined,
  likes: Math.floor(Math.random() * 10000),
  replies: Math.floor(Math.random() * 50),
  createdAt: new Date(Date.now() - Math.random() * 3 * 24 * 60 * 60 * 1000),
  user: mockCreators[i % mockCreators.length],
  isLiked: Math.random() > 0.8,
}));

// ==================== MOCK NOTIFICATIONS ====================
export const mockNotifications: Notification[] = Array.from({ length: 30 }, (_, i) => {
  const types: Notification['type'][] = ['like', 'comment', 'follow', 'mention', 'share', 'system'];
  const type = types[i % types.length];
  return {
    id: `notif_${i + 1}`,
    type,
    fromUser: type !== 'system' ? mockCreators[i % mockCreators.length] : undefined,
    video: ['like', 'comment', 'share', 'mention'].includes(type) ? mockVideos[i % mockVideos.length] : undefined,
    comment: type === 'comment' ? mockComments[i % mockComments.length] : undefined,
    message: type === 'system' ? 'Welcome to CreatorX Ultra Pro! Start creating amazing content.' : undefined,
    isRead: i > 10,
    createdAt: new Date(Date.now() - i * 60 * 60 * 1000),
  };
});

// ==================== MOCK HASHTAGS ====================
export const mockHashtags: Hashtag[] = [
  { id: '1', tag: 'fyp', videos: 125000000, views: 4500000000, rank: 1, isFollowing: true },
  { id: '2', tag: 'viral', videos: 89000000, views: 3200000000, rank: 2, isFollowing: false },
  { id: '3', tag: 'trending', videos: 67000000, views: 2800000000, rank: 3, isFollowing: true },
  { id: '4', tag: 'dance', videos: 45000000, views: 1800000000, rank: 4, isFollowing: false },
  { id: '5', tag: 'comedy', videos: 38000000, views: 1500000000, rank: 5, isFollowing: true },
  { id: '6', tag: 'music', videos: 34000000, views: 1200000000, rank: 6, isFollowing: false },
  { id: '7', tag: 'fitness', videos: 28000000, views: 980000000, rank: 7, isFollowing: true },
  { id: '8', tag: 'food', videos: 25000000, views: 890000000, rank: 8, isFollowing: false },
  { id: '9', tag: 'travel', videos: 22000000, views: 780000000, rank: 9, isFollowing: true },
  { id: '10', tag: 'art', videos: 18000000, views: 650000000, rank: 10, isFollowing: false },
];

// ==================== MOCK CHALLENGES ====================
export const mockChallenges: Challenge[] = [
  {
    id: '1',
    name: 'Dance Challenge',
    description: 'Show us your best dance moves!',
    creator: mockCreators[1],
    videos: 125000,
    views: 4500000,
    banner: 'https://picsum.photos/seed/challenge1/800/400',
    isParticipated: false,
    startedAt: new Date('2024-01-01'),
    endsAt: new Date('2024-02-01'),
  },
  {
    id: '2',
    name: 'Comedy Skit',
    description: 'Make us laugh! Best skit wins.',
    creator: mockCreators[2],
    videos: 89000,
    views: 3200000,
    banner: 'https://picsum.photos/seed/challenge2/800/400',
    isParticipated: true,
    startedAt: new Date('2024-01-15'),
  },
  {
    id: '3',
    name: 'Fitness Flow',
    description: 'Share your workout routine',
    creator: mockCreators[3],
    videos: 67000,
    views: 2800000,
    banner: 'https://picsum.photos/seed/challenge3/800/400',
    isParticipated: false,
    startedAt: new Date('2024-01-20'),
    endsAt: new Date('2024-02-20'),
  },
  {
    id: '4',
    name: 'Food Art',
    description: 'Create edible art!',
    creator: mockCreators[4],
    videos: 45000,
    views: 1800000,
    banner: 'https://picsum.photos/seed/challenge4/800/400',
    isParticipated: false,
    startedAt: new Date('2024-01-25'),
  },
  {
    id: '5',
    name: 'Travel Vlog',
    description: 'Best travel moments',
    creator: mockCreators[5],
    videos: 34000,
    views: 1500000,
    banner: 'https://picsum.photos/seed/challenge5/800/400',
    isParticipated: true,
    startedAt: new Date('2024-01-28'),
  },
];

// ==================== MOCK TRENDING CREATORS ====================
export const mockTrendingCreators: TrendingCreator[] = mockCreators.slice(0, 10).map((creator, i) => ({
  id: creator.id,
  creator,
  rank: i + 1,
  growth: Math.floor(Math.random() * 50) + 10,
  videos: Math.floor(Math.random() * 100) + 20,
}));

// ==================== MOCK AUDIO TRACKS ====================
export const mockAudioTracks: AudioTrack[] = Array.from({ length: 50 }, (_, i) => ({
  id: `music_${i + 1}`,
  title: [
    'Summer Vibes',
    'Midnight Dreams',
    'Electric Feel',
    'Sunset Boulevard',
    'City Nights',
    'Dancing Stars',
    'Ocean Wave',
    'Mountain High',
    'Party Time',
    'Chill Mode',
  ][i % 10],
  artist: mockCreators[i % mockCreators.length].displayName,
  duration: 15 + Math.floor(Math.random() * 45),
  uri: `https://example.com/audio/track_${i + 1}.mp3`,
  cover: `https://picsum.photos/seed/music${i + 1}/200`,
  usage: Math.floor(Math.random() * 100000),
  isTrending: i < 20,
  isOriginal: i < 10,
  album: `Album ${Math.floor(i / 10) + 1}`,
}));

// ==================== MOCK FILTERS ====================
export const mockFilters: Filter[] = [
  { id: '1', name: 'Normal', preview: 'https://picsum.photos/seed/filter1/100', category: 'color', intensity: 1, isPremium: false },
  { id: '2', name: 'Vivid', preview: 'https://picsum.photos/seed/filter2/100', category: 'color', intensity: 1.2, isPremium: false },
  { id: '3', name: 'Warm', preview: 'https://picsum.photos/seed/filter3/100', category: 'color', intensity: 1, isPremium: false },
  { id: '4', name: 'Cool', preview: 'https://picsum.photos/seed/filter4/100', category: 'color', intensity: 1, isPremium: false },
  { id: '5', name: 'Retro', preview: 'https://picsum.photos/seed/filter5/100', category: 'effect', intensity: 1, isPremium: false },
  { id: '6', name: 'B&W', preview: 'https://picsum.photos/seed/filter6/100', category: 'color', intensity: 1, isPremium: false },
  { id: '7', name: 'Noir', preview: 'https://picsum.photos/seed/filter7/100', category: 'effect', intensity: 1, isPremium: true },
  { id: '8', name: 'Glow', preview: 'https://picsum.photos/seed/filter8/100', category: 'effect', intensity: 1, isPremium: true },
  { id: '9', name: 'Sparkle', preview: 'https://picsum.photos/seed/filter9/100', category: 'effect', intensity: 1, isPremium: true },
  { id: '10', name: 'Blur', preview: 'https://picsum.photos/seed/filter10/100', category: 'blur', intensity: 0.5, isPremium: false },
];

// ==================== MOCK BRAND DEALS ====================
export const mockBrandDeals: BrandDeal[] = [
  {
    id: '1',
    brand: 'Nike',
    brandLogo: 'https://picsum.photos/seed/brand1/100',
    offer: 5000,
    description: 'Promote our new athletic wear collection',
    requirements: '2 TikTok videos per week for 4 weeks',
    duration: 28,
    status: 'pending',
    createdAt: new Date('2024-01-20'),
  },
  {
    id: '2',
    brand: 'Samsung',
    brandLogo: 'https://picsum.photos/seed/brand2/100',
    offer: 8000,
    description: 'Showcase the new Galaxy phone features',
    requirements: '1 video featuring product',
    duration: 14,
    status: 'pending',
    createdAt: new Date('2024-01-22'),
  },
  {
    id: '3',
    brand: 'Coca-Cola',
    brandLogo: 'https://picsum.photos/seed/brand3/100',
    offer: 3000,
    description: 'Summer campaign video',
    requirements: 'Creative video with product',
    duration: 7,
    status: 'accepted',
    createdAt: new Date('2024-01-15'),
  },
];

// ==================== MOCK TRANSACTIONS ====================
export const mockTransactions: Transaction[] = Array.from({ length: 20 }, (_, i) => ({
  id: `txn_${i + 1}`,
  amount: Math.floor(Math.random() * 1000) + 100,
  type: ['withdrawal', 'gift', 'brand_deal', 'tip'][Math.floor(Math.random() * 4)] as Transaction['type'],
  status: i < 15 ? 'completed' : 'pending',
  createdAt: new Date(Date.now() - i * 24 * 60 * 60 * 1000),
  details: 'Payment processed successfully',
}));

// ==================== AI SUGGESTIONS ====================
export const aiSuggestions: AISuggestion[] = [
  { id: '1', text: 'How to get more likes?', icon: 'heart' },
  { id: '2', text: 'Best posting time?', icon: 'clock' },
  { id: '3', text: 'Trending hashtags?', icon: 'hash' },
  { id: '4', text: 'Growth tips?', icon: 'trending-up' },
  { id: '5', text: 'Monetization help?', icon: 'dollar' },
];

// ==================== AI CHAT MESSAGES ====================
export const aiChatResponses: AIChatMessage[] = [
  { id: '1', role: 'assistant', text: 'Hi! I\'m your AI assistant. How can I help you today?', timestamp: new Date() },
];

// ==================== HAPTIC FEEDBACK HELPERS ====================
export const Haptics = {
  light: () => { /* Will be handled in component */ },
  medium: () => { /* Will be handled in component */ },
  heavy: () => { /* Will be handled in component */ },
  selection: () => { /* Will be handled in component */ },
  success: () => { /* Will be handled in component */ },
  warning: () => { /* Will be handled in component */ },
  error: () => { /* Will be handled in component */ },
};