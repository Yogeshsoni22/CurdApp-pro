import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Alert,
  Dimensions,
  StatusBar,
} from 'react-native';

const { width } = Dimensions.get('window');

const CARD_WIDTH = (width - 40) / 2;

const blogs = [
  {
    id: '1',
    title: 'React Native',
    description: 'Learn React Native from beginner to advanced.',
    image: 'https://picsum.photos/300/200?random=1',
  },
  {
    id: '2',
    title: 'JavaScript',
    description: 'Master modern JavaScript with practical examples.',
    image: 'https://picsum.photos/300/200?random=2',
  },
  {
    id: '3',
    title: 'TypeScript',
    description: 'Build scalable applications using TypeScript.',
    image: 'https://picsum.photos/300/200?random=3',
  },
  {
    id: '4',
    title: 'React Navigation',
    description: 'Learn Stack and Bottom Tab Navigation.',
    image: 'https://picsum.photos/300/200?random=4',
  },
  {
    id: '5',
    title: 'Redux Toolkit',
    description: 'Manage application state efficiently.',
    image: 'https://picsum.photos/300/200?random=5',
  },
  {
    id: '6',
    title: 'Firebase',
    description: 'Authentication, Firestore and Storage.',
    image: 'https://picsum.photos/300/200?random=6',
  },
];

export default function BlogScreen() {
  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.cardContent}>
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>

        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => Alert.alert(item.title + ' selected!')}
        >
          <Text style={styles.buttonText}>More Information</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#ffffff" barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.heading}>📚 Latest Blogs</Text>
        <Text style={styles.subHeading}>Discover the latest articles</Text>
      </View>

      {/* Blog List */}
      <FlatList
        data={blogs}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },

  header: {
    paddingHorizontal: 15,
    paddingVertical: 15,
  },

  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#222',
  },

  subHeading: {
    fontSize: 15,
    color: '#777',
    marginTop: 5,
  },

  list: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },

  row: {
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  card: {
    width: CARD_WIDTH,
    backgroundColor: '#fff',
    borderRadius: 12,

    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 3,
    },

    elevation: 5,
    overflow: 'hidden',
  },

  image: {
    width: '100%',
    height: 120,
  },

  cardContent: {
    padding: 10,
  },

  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 5,
  },

  description: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
    marginBottom: 12,
  },

  button: {
    backgroundColor: '#0A84FF',
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
});
