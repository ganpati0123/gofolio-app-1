// CreatorX Ultra Pro - Custom Hooks

import { useState, useEffect, useCallback, useRef } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { useColorScheme } from 'expo-router';
import { STORAGE_KEYS, calculateGrowthRate, paginate, sleep } from '../utils';
import { UserSettings, UserData, Creator, Video, Notification, Hashtag, Challenge, AudioTrack, Filter, BrandDeal, Transaction, ProfileStats, Earnings } from '../types';
import { mockCreators, mockVideos, mockComments, mockNotifications, mockHashtags, mockChallenges, mockAudioTracks, mockFilters, mockBrandDeals, mockTransactions, mockTrendingCreators, currentUser, aiChatResponses, aiSuggestions } from '../constants';

// ==================== USE STORAGE ====================
export const useStorage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getItem = async <T>(key: string, defaultValue: T): Promise<T> => {
    try {
      const value = await AsyncStorage.getItem(key);
      return value ? JSON.parse(value) : defaultValue;
    } catch (err) {
      console.error(`Error getting ${key}:`, err);
      return defaultValue;
    }
  };

  const setItem = async <T>(key: string, value: T): Promise<void> => {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.error(`Error setting ${key}:`, err);
      setError(err instanceof Error ? err.message : 'Unknown error');
    }
  };

  const removeItem = async (key: string): Promise<void> => {
    try {
      await AsyncStorage.removeItem(key);
    } catch (err) {
      console.error(`Error removing ${key}:`, err);
    }
  };

  const clearAll = async (): Promise<void> => {
    try {
      const keys = await AsyncStorage.getAllKeys();
      await AsyncStorage.multiRemove(keys);
    } catch (err) {
      console.error('Error clearing storage:', err);
    }
  };

  useEffect(() => {
    const init = async () => {
      setIsLoading(false);
    };
    init();
  }, []);

  return { isLoading, error, getItem, setItem, removeItem, clearAll };
};

// ==================== USE HAPTICS ====================
export const useHaptics = () => {
  const [isEnabled, setIsEnabled] = useState(true);

  const light = useCallback(async () => {
    if (isEnabled) {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  }, [isEnabled]);

  const medium = useCallback(async () => {
    if (isEnabled) {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
  }, [isEnabled]);

  const heavy = useCallback(async () => {
    if (isEnabled) {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    }
  }, [isEnabled]);

  const selection = useCallback(async () => {
    if (isEnabled) {
      await Haptics.selectionAsync();
    }
  }, [isEnabled]);

  const success = useCallback(async () => {
    if (isEnabled) {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  }, [isEnabled]);

  const warning = useCallback(async () => {
    if (isEnabled) {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }
  }, [isEnabled]);

  const error = useCallback(async () => {
    if (isEnabled) {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
  }, [isEnabled]);

  const toggle = useCallback(() => {
    setIsEnabled((prev) => !prev);
  }, []);

  return {
    isEnabled,
    setIsEnabled,
    light,
    medium,
    heavy,
    selection,
    success,
    warning,
    error,
    toggle,
  };
};

// ==================== USE VIDEOS ====================
export const useVideos = (initialSize: number = 10) => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const loadingRef = useRef(false);

  const loadVideos = useCallback(async (pageNum: number = 1) => {
    if (loadingRef.current) return;
    loadingRef.current = true;
    setIsLoading(true);
    await sleep(800);
    const { data, hasMore: more } = paginate(mockVideos, pageNum, initialSize);
    if (pageNum === 1) {
      setVideos(data);
    } else {
      setVideos((prev) => [...prev, ...data]);
    }
    setHasMore(more);
    setPage(pageNum);
    setIsLoading(false);
    loadingRef.current = false;
  }, [initialSize]);

  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    await loadVideos(1);
    setIsRefreshing(false);
  }, [loadVideos]);

  const loadMore = useCallback(async () => {
    if (!loadingRef.current && hasMore) {
      await loadVideos(page + 1);
    }
  }, [loadVideos, page, hasMore]);

  useEffect(() => {
    loadVideos();
  }, []);

  return { videos, isLoading, hasMore, isRefreshing, refresh, loadMore };
};

// ==================== USE CREATORS ====================
export const useCreators = () => {
  const [creators, setCreators] = useState<Creator[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadCreators = useCallback(async () => {
    setIsLoading(true);
    await sleep(600);
    setCreators(mockCreators);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadCreators();
  }, []);

  return { creators, isLoading, loadCreators };
};

// ==================== USE NOTIFICATIONS ====================
export const useNotifications = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(false);

  const loadNotifications = useCallback(async () => {
    setIsLoading(true);
    await sleep(700);
    setNotifications(mockNotifications);
    setHasMore(false);
    setIsLoading(false);
  }, []);

  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    await loadNotifications();
    setIsRefreshing(false);
  }, [loadNotifications]);

  const markAsRead = useCallback(async (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  }, []);

  const markAllAsRead = useCallback(async () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  }, []);

  useEffect(() => {
    loadNotifications();
  }, []);

  return { notifications, isLoading, isRefreshing, hasMore, refresh, markAsRead, markAllAsRead };
};

// ==================== USE HASHTAGS ====================
export const useHashtags = () => {
  const [hashtags, setHashtags] = useState<Hashtag[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadHashtags = useCallback(async () => {
    setIsLoading(true);
    await sleep(500);
    setHashtags(mockHashtags);
    setIsLoading(false);
  }, []);

  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    await loadHashtags();
    setIsRefreshing(false);
  }, [loadHashtags]);

  const toggleFollow = useCallback(async (id: string) => {
    setHashtags((prev) =>
      prev.map((h) => (h.id === id ? { ...h, isFollowing: !h.isFollowing } : h))
    );
  }, []);

  useEffect(() => {
    loadHashtags();
  }, []);

  return { hashtags, isLoading, isRefreshing, refresh, toggleFollow };
};

// ==================== USE CHALLENGES ====================
export const useChallenges = () => {
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadChallenges = useCallback(async () => {
    setIsLoading(true);
    await sleep(600);
    setChallenges(mockChallenges);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadChallenges();
  }, []);

  return { challenges, isLoading, loadChallenges };
};

// ==================== USE TRENDING CREATORS ====================
export const useTrendingCreators = () => {
  const [creators, setCreators] = useState(mockTrendingCreators);
  const [isLoading, setIsLoading] = useState(true);

  const loadCreators = useCallback(async () => {
    setIsLoading(true);
    await sleep(500);
    setCreators(mockTrendingCreators);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadCreators();
  }, []);

  return { creators, isLoading, loadCreators };
};

// ==================== USE AUDIO TRACKS ====================
export const useAudioTracks = () => {
  const [tracks, setTracks] = useState<AudioTrack[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadTracks = useCallback(async () => {
    setIsLoading(true);
    await sleep(600);
    setTracks(mockAudioTracks);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadTracks();
  }, []);

  return { tracks, isLoading, loadTracks };
};

// ==================== USE FILTERS ====================
export const useFilters = () => {
  const [filters, setFilters] = useState<Filter[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadFilters = useCallback(async () => {
    setIsLoading(true);
    await sleep(400);
    setFilters(mockFilters);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadFilters();
  }, []);

  return { filters, isLoading, loadFilters };
};

// ==================== USE BRAND DEALS ====================
export const useBrandDeals = () => {
  const [deals, setDeals] = useState<BrandDeal[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadDeals = useCallback(async () => {
    setIsLoading(true);
    await sleep(700);
    setDeals(mockBrandDeals);
    setIsLoading(false);
  }, []);

  const acceptDeal = useCallback(async (id: string) => {
    setDeals((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: 'accepted' as const } : d))
    );
  }, []);

  const declineDeal = useCallback(async (id: string) => {
    setDeals((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: 'declined' as const } : d))
    );
  }, []);

  useEffect(() => {
    loadDeals();
  }, []);

  return { deals, isLoading, loadDeals, acceptDeal, declineDeal };
};

// ==================== USE TRANSACTIONS ====================
export const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadTransactions = useCallback(async () => {
    setIsLoading(true);
    await sleep(600);
    setTransactions(mockTransactions);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadTransactions();
  }, []);

  return { transactions, isLoading, loadTransactions };
};

// ==================== USE COMMENTS ====================
export const useComments = (videoId: string) => {
  const [comments, setComments] = useState<typeof mockComments>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadComments = useCallback(async () => {
    setIsLoading(true);
    await sleep(800);
    const videoComments = mockComments.filter((c) => c.videoId === videoId);
    setComments(videoComments);
    setIsLoading(false);
  }, [videoId]);

  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    await loadComments();
    setIsRefreshing(false);
  }, [loadComments]);

  const addComment = useCallback(async (text: string) => {
    const newComment = {
      id: `comment_${Date.now()}`,
      text,
      userId: currentUser.id,
      videoId,
      likes: 0,
      replies: 0,
      createdAt: new Date(),
      user: currentUser,
      isLiked: false,
    };
    setComments((prev) => [newComment, ...prev]);
  }, [videoId]);

  const likeComment = useCallback(async (id: string) => {
    setComments((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, isLiked: !c.isLiked, likes: c.isLiked ? c.likes - 1 : c.likes + 1 }
          : c
      )
    );
  }, []);

  useEffect(() => {
    loadComments();
  }, []);

  return { comments, isLoading, isRefreshing, refresh, addComment, likeComment };
};

// ==================== USE PROFILE STATS ====================
export const useProfileStats = () => {
  const [stats, setStats] = useState<ProfileStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadStats = useCallback(async () => {
    setIsLoading(true);
    await sleep(800);
    setStats({
      totalViews: 1250000,
      totalLikes: 85000,
      totalComments: 12000,
      shares: 5000,
      followerGrowth: Array.from({ length: 30 }, (_, i) => ({
        date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        count: Math.floor(Math.random() * 100) + 10,
      })),
      likeGrowth: Array.from({ length: 30 }, (_, i) => ({
        date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        count: Math.floor(Math.random() * 500) + 50,
      })),
      viewGrowth: Array.from({ length: 30 }, (_, i) => ({
        date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        count: Math.floor(Math.random() * 5000) + 500,
      })),
    });
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadStats();
  }, []);

  return { stats, isLoading, loadStats };
};

// ==================== USE EARNINGS ====================
export const useEarnings = () => {
  const [earnings, setEarnings] = useState<Earnings | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadEarnings = useCallback(async () => {
    setIsLoading(true);
    await sleep(600);
    setEarnings({
      total: 15850,
      pending: 2350,
      available: 8500,
      thisMonth: 3200,
      lastMonth: 2800,
      breakdown: [
        { source: 'views', amount: 1500, percentage: 35 },
        { source: 'gifts', amount: 800, percentage: 20 },
        { source: 'brand_deals', amount: 2500, percentage: 55 },
        { source: 'tips', amount: 200, percentage: 10 },
      ],
    });
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadEarnings();
  }, []);

  return { earnings, isLoading, loadEarnings };
};

// ==================== USE AI ASSISTANT ====================
export const useAIAssistant = () => {
  const [messages, setMessages] = useState(aiChatResponses);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions] = useState(aiSuggestions);

  const sendMessage = useCallback(async (text: string) => {
    const userMessage = {
      id: `msg_${Date.now()}`,
      role: 'user' as const,
      text,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    await sleep(1500);

    const responses = [
      "That's a great question! Based on your content, I'd suggest posting between 6-8 PM when your audience is most active.",
      "Your hashtag strategy could use some optimization. Try mixing trending tags with niche ones.",
      "To grow your following, consistency is key. Try posting at least once daily for the next 2 weeks.",
      "Great engagement on your recent content! Keep doing what you're doing.",
      "Your video quality is improving! Consider adding more text overlays for better retention.",
    ];
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];

    const assistantMessage = {
      id: `msg_${Date.now()}_assistant`,
      role: 'assistant' as const,
      text: randomResponse,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, assistantMessage]);
    setIsLoading(false);
  }, []);

  const clearMessages = useCallback(() => {
    setMessages(aiChatResponses);
  }, []);

  return { messages, isLoading, suggestions, sendMessage, clearMessages };
};

// ==================== USE FAVORITES ====================
export const useFavorites = () => {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadFavorites = useCallback(async () => {
    setIsLoading(true);
    await sleep(300);
    const stored = await AsyncStorage.getItem(STORAGE_KEYS.FAVORITES);
    setFavorites(stored ? JSON.parse(stored) : []);
    setIsLoading(false);
  }, []);

  const addFavorite = useCallback(async (videoId: string) => {
    setFavorites((prev) => {
      const updated = [...prev, videoId];
      AsyncStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const removeFavorite = useCallback(async (videoId: string) => {
    setFavorites((prev) => {
      const updated = prev.filter((id) => id !== videoId);
      AsyncStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const toggleFavorite = useCallback(async (videoId: string) => {
    if (favorites.includes(videoId)) {
      await removeFavorite(videoId);
    } else {
      await addFavorite(videoId);
    }
  }, [favorites, addFavorite, removeFavorite]);

  const isFavorite = useCallback((videoId: string) => {
    return favorites.includes(videoId);
  }, [favorites]);

  useEffect(() => {
    loadFavorites();
  }, []);

  return { favorites, isLoading, addFavorite, removeFavorite, toggleFavorite, isFavorite };
};

// ==================== USE SETTINGS ====================
export const useSettings = () => {
  const [settings, setSettings] = useState<UserSettings>({
    darkMode: false,
    hapticFeedback: true,
    autoPlayVideos: true,
    downloadOverWifi: true,
    dataSaver: false,
    language: 'en',
    notifications: {
      likes: true,
      comments: true,
      follows: true,
      mentions: true,
      sounds: true,
    },
  });
  const [isLoading, setIsLoading] = useState(true);

  const loadSettings = useCallback(async () => {
    setIsLoading(true);
    await sleep(300);
    const stored = await AsyncStorage.getItem(STORAGE_KEYS.USER_SETTINGS);
    if (stored) {
      setSettings({ ...settings, ...JSON.parse(stored) });
    }
    setIsLoading(false);
  }, []);

  const updateSettings = useCallback(async (newSettings: Partial<UserSettings>) => {
    setSettings((prev) => {
      const updated = { ...prev, ...newSettings };
      AsyncStorage.setItem(STORAGE_KEYS.USER_SETTINGS, JSON.stringify(updated));
      return updated;
    });
  }, []);

  useEffect(() => {
    loadSettings();
  }, []);

  return { settings, isLoading, updateSettings };
};

// ==================== USE DARK MODE ====================
export const useDarkMode = () => {
  const colorScheme = useColorScheme();
  const [isDark, setIsDark] = useState(colorScheme === 'dark');

  useEffect(() => {
    const load = async () => {
      const stored = await AsyncStorage.getItem(STORAGE_KEYS.DARK_MODE);
      if (stored !== null) {
        setIsDark(stored === 'true');
      } else {
        setIsDark(colorScheme === 'dark');
      }
    };
    load();
  }, [colorScheme]);

  const toggle = useCallback(async () => {
    setIsDark((prev) => {
      const newValue = !prev;
      AsyncStorage.setItem(STORAGE_KEYS.DARK_MODE, String(newValue));
      return newValue;
    });
  }, []);

  return { isDark, toggle };
};

// ==================== USE SKELETON LOADER ====================
export const useSkeletonLoader = (count: number = 5) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return Array.from({ length: count }, (_, i) => i);
};

// ==================== USE INFINITE SCROLL ====================
export const useInfiniteScroll = <T,>(
  items: T[],
  pageSize: number = 10
) => {
  const [displayedItems, setDisplayedItems] = useState<T[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const loadMore = useCallback(async () => {
    if (isLoading || !hasMore) return;
    setIsLoading(true);
    await sleep(500);
    const nextPage = page + 1;
    const startIndex = (nextPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const newItems = items.slice(startIndex, endIndex);
    if (newItems.length > 0) {
      setDisplayedItems((prev) => [...prev, ...newItems]);
      setPage(nextPage);
    }
    setHasMore(endIndex < items.length);
    setIsLoading(false);
  }, [items, page, pageSize, isLoading, hasMore]);

  useEffect(() => {
    setDisplayedItems(items.slice(0, pageSize));
  }, [items, pageSize]);

  return { displayedItems, hasMore, isLoading, loadMore };
};

// ==================== USE INTERSECTION SCROLL ====================
export const useSectionScroll = (sections: string[]) => {
  const [activeSection, setActiveSection] = useState(sections[0]);
  const [sectionsData, setSectionsData] = useState<{ [key: string]: number }>({});

  const registerSection = useCallback((section: string, y: number) => {
    setSectionsData((prev) => ({ ...prev, [section]: y }));
  }, []);

  const scrollToSection = useCallback((section: string) => {
    setActiveSection(section);
  }, []);

  return { activeSection, registerSection, scrollToSection, sectionsData };
};