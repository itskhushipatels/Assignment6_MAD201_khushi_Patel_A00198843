import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type Article = {
  id: string;            
  title: string;
  author?: string;
  content?: string;
  description?: string;
  imageUrl?: string;
  url?: string;
  date?: string;
};

type FavoritesContextType = {
  favorites: Article[];
  loadingFavorites: boolean;
  isFavorite: (id: string) => boolean;
  addFavorite: (article: Article) => Promise<void>;
  removeFavorite: (id: string) => Promise<void>;
  refreshFavorites: () => Promise<void>;
};

const STORAGE_KEY = "@favorites";

const FavoritesContext = createContext<FavoritesContextType | null>(null);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<Article[]>([]);
  const [loadingFavorites, setLoadingFavorites] = useState(true);

  const refreshFavorites = async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      const parsed: Article[] = raw ? JSON.parse(raw) : [];
      setFavorites(Array.isArray(parsed) ? parsed : []);
    } catch {
      setFavorites([]);
    } finally {
      setLoadingFavorites(false);
    }
  };

  useEffect(() => {
    refreshFavorites();
  }, []);

  const persist = async (items: Article[]) => {
    setFavorites(items);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  };

  const isFavorite = (id: string) => favorites.some((a) => a.id === id);

  const addFavorite = async (article: Article) => {
    const exists = favorites.some((a) => a.id === article.id);
    if (exists) return;
    const updated = [article, ...favorites];
    await persist(updated);
  };

  const removeFavorite = async (id: string) => {
    const updated = favorites.filter((a) => a.id !== id);
    await persist(updated);
  };

  const value = useMemo(
    () => ({
      favorites,
      loadingFavorites,
      isFavorite,
      addFavorite,
      removeFavorite,
      refreshFavorites,
    }),
    [favorites, loadingFavorites]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used inside FavoritesProvider");
  return ctx;
}
