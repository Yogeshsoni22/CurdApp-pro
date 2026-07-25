import React, { useEffect } from 'react';
import {
  View,
  FlatList,
  Text,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useItems } from '../context/ItemContext';
import { deleteItem as deleteItemApi } from '../api/itemService';
import ItemCard from '../components/ItemCard';
import { colors, spacing } from '../theme';
import { HomeStackParamList } from '../types';

type Props = NativeStackScreenProps<HomeStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const { items, loading, refreshing, refreshItems } = useItems();

  useEffect(() => {
    refreshItems();
  }, [refreshItems]);

  const handleDelete = (id: string, name: string) => {
    Alert.alert('Delete item', `Are you sure you want to delete "${name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteItemApi(id);
            refreshItems(true);
          } catch (error) {
            Alert.alert('Error', 'Could not delete item.');
          }
        },
      },
    ]);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item._id}
        contentContainerStyle={items.length === 0 ? styles.emptyList : styles.list}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={() => refreshItems(true)} colors={[colors.primary]} />
        }
        renderItem={({ item }) => (
          <ItemCard
            item={item}
            onEdit={() => navigation.navigate('Edit', { item })}
            onDelete={() => handleDelete(item._id, item.name)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Icon name="file-tray-outline" size={56} color={colors.textMuted} />
            <Text style={styles.emptyTitle}>No items yet</Text>
            <Text style={styles.emptySubtitle}>Tap the Add tab below to create your first item</Text>
          </View>
        }
      />

      <TouchableOpacity style={styles.fab} onPress={() => navigation.getParent()?.navigate('AddTab' as never)}>
        <Icon name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  list: { padding: spacing.md },
  emptyList: { flexGrow: 1, justifyContent: 'center', padding: spacing.md },
  emptyState: { alignItems: 'center', paddingHorizontal: spacing.lg },
  emptyTitle: { fontSize: 18, fontWeight: '600', color: colors.text, marginTop: spacing.md },
  emptySubtitle: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 6,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.lg,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
});
