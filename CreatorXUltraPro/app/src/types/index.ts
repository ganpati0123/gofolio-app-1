// CreatorX Ultra Pro - TypeScript Interfaces & Types

// ==================== VIDEO TYPES ====================
export interface Video {
  id: string;
  uri: string;
  thumbnail: string;
  duration: number;
  caption: string;
  hashtags: string[];
  mentions: string[];
  musicId: string;
  likes: number;
  comments: number;
  shares: number;
  views: number;
  createdAt: Date;
  creator: Creator;
  isLiked: boolean;
  isBookmarked: boolean;
}

export interface VideoComment {
  id: string;
  text: string;
  userId: string;
  videoId: string;
  parentId?: string;
  likes: number;
  replies: number;
  createdAt: Date;
  user: Creator;
  isLiked: boolean;
}

// ==================== CREATOR TYPES ====================
export interface Creator {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  bio: string;
  verified: boolean;
  followers: number;
  following: number;
  likes: number;
  videos: number;
  isFollowing: boolean;
  isBlocked: boolean;
  links?: SocialLink[];
  joinedAt: Date;
}

export interface SocialLink {
  id: string;
  type: 'instagram' | 'twitter' | 'youtube' | 'website';
  url: string;
  displayName: string;
}

// ==================== NOTIFICATION TYPES ====================
export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'mention' | 'share' | 'system';
  fromUser?: Creator;
  video?: Video;
  comment?: VideoComment;
  message?: string;
  isRead: boolean;
  createdAt: Date;
}

export interface NotificationGroup {
  type: 'today' | 'yesterday' | 'this_week' | 'earlier';
  notifications: Notification[];
}

// ==================== TRENDING TYPES ====================
export interface Hashtag {
  id: string;
  tag: string;
  videos: number;
  views: number;
  rank: number;
  isFollowing: boolean;
}

export interface Challenge {
  id: string;
  name: string;
  description: string;
  creator: Creator;
  videos: number;
  views: number;
  banner: string;
  isParticipated: boolean;
  startedAt: Date;
  endsAt?: Date;
}

export interface TrendingCreator {
  id: string;
  creator: Creator;
  rank: number;
  growth: number;
  videos: number;
}

// ==================== MONETIZATION TYPES ====================
export interface Earnings {
  total: number;
  pending: number;
  available: number;
  thisMonth: number;
  lastMonth: number;
  breakdown: EarningsBreakdown[];
}

export interface EarningsBreakdown {
  source: 'views' | 'gifts' | 'brand_deals' | 'tips';
  amount: number;
  percentage: number;
}

export interface Transaction {
  id: string;
  amount: number;
  type: 'withdrawal' | 'gift' | 'brand_deal' | 'tip' | 'refund';
  status: 'pending' | 'completed' | 'failed';
  createdAt: Date;
  details: string;
}

export interface BrandDeal {
  id: string;
  brand: string;
  brandLogo: string;
  offer: number;
  description: string;
  requirements: string;
  duration: number;
  status: 'pending' | 'accepted' | 'declined';
  createdAt: Date;
}

// ==================== AUDIO/MUSIC TYPES ====================
export interface AudioTrack {
  id: string;
  title: string;
  artist: string;
  duration: number;
  uri: string;
  cover: string;
  usage: number;
  isTrending: boolean;
  isOriginal: boolean;
  album?: string;
}

// ==================== FILTER TYPES ====================
export interface Filter {
  id: string;
  name: string;
  preview: string;
  category: string;
  intensity: number;
  isPremium: boolean;
}

// ==================== EDITING TYPES ====================
export interface EditOptions {
  startTime: number;
  endTime: number;
  speed: number;
  volume: number;
  filterId?: string;
  trimStart: number;
  trimEnd: number;
}

// ==================== PROFILE TYPES ====================
export interface ProfileStats {
  totalViews: number;
  totalLikes: number;
  totalComments: number;
  shares: number;
  followerGrowth: DailyStats[];
  likeGrowth: DailyStats[];
  viewGrowth: DailyStats[];
}

export interface DailyStats {
  date: string;
  count: number;
}

// ==================== AI ASSISTANT TYPES ====================
export interface AIChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: Date;
}

export interface AISuggestion {
  id: string;
  text: string;
  icon: string;
}

// ==================== STORAGE TYPES ====================
export interface UserSettings {
  darkMode: boolean;
  hapticFeedback: boolean;
  autoPlayVideos: boolean;
  downloadOverWifi: boolean;
  dataSaver: boolean;
  language: string;
  notifications: NotificationSettings;
}

export interface NotificationSettings {
  likes: boolean;
  comments: boolean;
  follows: boolean;
  mentions: boolean;
  sounds: boolean;
}

export interface UserData {
  favorites: string[];
  bookmarks: string[];
  history: Video[];
  drafts: VideoDraft[];
}

export interface VideoDraft {
  id: string;
  video: Video;
  editOptions: EditOptions;
  savedAt: Date;
}

// ==================== UI TYPES ====================
export interface SkeletonProps {
  width: number | string;
  height: number;
  borderRadius?: number;
  style?: object;
}

export interface BottomSheetOption {
  id: string;
  label: string;
  icon: string;
  action: () => void;
  destructive?: boolean;
}

export interface TabBarIcon {
  name: string;
  focused: boolean;
  color: string;
  size: number;
}

// ==================== RESPONSIVE TYPES ====================
export interface ScreenDimensions {
  width: number;
  height: number;
  isSmall: boolean;
  isMedium: boolean;
  isLarge: boolean;
}

export interface AnimationConfig {
  duration: number;
  easing: (value: number) => number;
}

// ==================== API RESPONSE TYPES ====================
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  hasMore: boolean;
  cursor?: string;
}

// ==================== FILTER TYPES ====================
export type NotificationType = 'like' | 'comment' | 'follow' | 'mention' | 'share' | 'system';
export type VideoAspectRatio = '9:16' | '16:9' | '1:1' | '4:5';
export type FilterCategory = 'beauty' | 'color' | 'effect' | 'blur';
export type SpeedLevel = '0.3x' | '0.5x' | '0.75x' | '1x' | '1.5x' | '2x' | '3x';
export type PrivacySetting = 'public' | 'friends' | 'private';

// ==================== CONTEXT TYPES ====================
export interface AppContextType {
  user: Creator;
  isDarkMode: boolean;
  settings: UserSettings;
  userData: UserData;
  favorites: string[];
  bookmarks: string[];
  isLoading: boolean;
  setUser: (user: Creator) => void;
  setDarkMode: (isDark: boolean) => void;
  updateSettings: (settings: Partial<UserSettings>) => void;
  addFavorite: (videoId: string) => void;
  removeFavorite: (videoId: string) => void;
  toggleBookmark: (videoId: string) => void;
  refreshData: () => Promise<void>;
}

export interface ThemeColors {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  border: string;
  error: string;
  success: string;
  warning: string;
  gradient: string[];
}