import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

export default function TestScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello 👋</Text>
          <Text style={styles.name}>Welcome Back!</Text>
        </View>

        <View style={styles.avatar}>
          <Icon name="person" size={34} color="#fff" />
        </View>
      </View>

      {/* Profile Card */}
      <View style={styles.profileCard}>
        <View style={styles.profileImage}>
          <Icon name="person" size={45} color="#4F46E5" />
        </View>

        <Text style={styles.userName}>John Doe</Text>
        <Text style={styles.email}>john@example.com</Text>

        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Statistics */}
      <Text style={styles.sectionTitle}>Statistics</Text>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Icon name="cube" size={28} color="#4F46E5" />
          <Text style={styles.statNumber}>120</Text>
          <Text style={styles.statLabel}>Products</Text>
        </View>

        <View style={styles.statCard}>
          <Icon name="cart" size={28} color="#16A34A" />
          <Text style={styles.statNumber}>85</Text>
          <Text style={styles.statLabel}>Orders</Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Icon name="people" size={28} color="#EA580C" />
          <Text style={styles.statNumber}>45</Text>
          <Text style={styles.statLabel}>Users</Text>
        </View>

        <View style={styles.statCard}>
          <Icon name="cash" size={28} color="#DC2626" />
          <Text style={styles.statNumber}>₹25K</Text>
          <Text style={styles.statLabel}>Revenue</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>Quick Actions</Text>

      <TouchableOpacity style={styles.actionCard}>
        <Icon name="add-circle" size={28} color="#4F46E5" />
        <Text style={styles.actionText}>Add New Item</Text>
        <Icon name="chevron-forward" size={22} color="#999" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.actionCard}>
        <Icon name="create" size={28} color="#4F46E5" />
        <Text style={styles.actionText}>Manage Items</Text>
        <Icon name="chevron-forward" size={22} color="#999" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.actionCard}>
        <Icon name="settings" size={28} color="#4F46E5" />
        <Text style={styles.actionText}>Settings</Text>
        <Icon name="chevron-forward" size={22} color="#999" />
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6FA',
    padding: 20,
  },

  header: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  greeting: {
    fontSize: 18,
    color: '#666',
  },

  name: {
    fontSize: 28,
    fontWeight: '700',
    color: '#222',
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#4F46E5',
    justifyContent: 'center',
    alignItems: 'center',
  },

  profileCard: {
    marginTop: 25,
    backgroundColor: '#fff',
    borderRadius: 20,
    alignItems: 'center',
    padding: 25,
    elevation: 4,
  },

  profileImage: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  userName: {
    marginTop: 15,
    fontSize: 22,
    fontWeight: '700',
    color: '#222',
  },

  email: {
    marginTop: 5,
    color: '#666',
    fontSize: 15,
  },

  editButton: {
    marginTop: 18,
    backgroundColor: '#4F46E5',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 10,
  },

  editText: {
    color: '#fff',
    fontWeight: '600',
  },

  sectionTitle: {
    marginTop: 30,
    marginBottom: 15,
    fontSize: 20,
    fontWeight: '700',
    color: '#222',
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  statCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 16,
    alignItems: 'center',
    paddingVertical: 20,
    elevation: 3,
  },

  statNumber: {
    marginTop: 10,
    fontSize: 24,
    fontWeight: '700',
    color: '#222',
  },

  statLabel: {
    marginTop: 5,
    color: '#777',
  },

  actionCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 18,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
  },

  actionText: {
    flex: 1,
    marginLeft: 15,
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
});
