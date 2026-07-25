import api from './client';
import { Item } from '../types';

interface ApiListResponse {
  success: boolean;
  count: number;
  data: Item[];
}

interface ApiItemResponse {
  success: boolean;
  data: Item;
}

export const fetchItems = async (): Promise<Item[]> => {
  const res = await api.get<ApiListResponse>('/items');
  return res.data.data;
};

export const createItem = async (payload: {
  name: string;
  description: string;
}): Promise<Item> => {
  const res = await api.post<ApiItemResponse>('/items', payload);
  return res.data.data;
};

export const updateItem = async (
  id: string,
  payload: Partial<{ name: string; description: string }>
): Promise<Item> => {
  const res = await api.put<ApiItemResponse>(`/items/${id}`, payload);
  return res.data.data;
};

export const deleteItem = async (id: string): Promise<void> => {
  await api.delete(`/items/${id}`);
};
