import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';
import { Alert } from 'react-native';
import { fetchItems } from '../api/itemService';
import { Item } from '../types';

interface ItemContextType {
  items: Item[];
  loading: boolean;
  refreshing: boolean;
  refreshItems: (silent?: boolean) => Promise<void>;
}

const ItemContext = createContext<ItemContextType | undefined>(undefined);

export const ItemProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const refreshItems = useCallback(async (silent = false) => {
    try {
      if (silent) setRefreshing(true);
      else setLoading(true);
      const data = await fetchItems();
      setItems(data);
    } catch (error) {
      Alert.alert('Connection error', 'Could not reach the server. Check your backend URL.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  return (
    <ItemContext.Provider value={{ items, loading, refreshing, refreshItems }}>
      {children}
    </ItemContext.Provider>
  );
};

export const useItems = (): ItemContextType => {
  const context = useContext(ItemContext);
  if (!context) throw new Error('useItems must be used within ItemProvider');
  return context;
};
