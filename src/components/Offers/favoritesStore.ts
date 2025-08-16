import { create } from "zustand";

interface Offer {
  id: string;
  title: string;
  image: string;
}

interface FavoritesState {
  favorites: Offer[];
  addFavorite: (offer: Offer) => void;
  removeFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favorites: [],

  addFavorite: (offer) =>
    set((state) => {
      if (state.favorites.find((item) => item.id === offer.id)) {
        return state; 
      }
      return { favorites: [...state.favorites, offer] };
    }),

  removeFavorite: (id) =>
    set((state) => ({
      favorites: state.favorites.filter((item) => item.id !== id),
    })),

  isFavorite: (id) => {
    return get().favorites.some((item) => item.id === id);
  },
}));
