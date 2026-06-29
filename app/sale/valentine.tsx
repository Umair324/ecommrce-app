import React from 'react';
import { StyleSheet, View, FlatList, Pressable, Image, Dimensions, StatusBar } from 'react-native';
import { Text } from '@react-navigation/elements';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, Stack } from 'expo-router';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.44;

const VALENTINE_ITEMS = [
  { id: '15', title: 'Premium Fragrance', price: 65, oldPrice: 130, image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500', category: 'Her' },
  { id: '1', title: 'Nike Air Max Red', price: 60, oldPrice: 120, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', category: 'Him' },
  { id: '7', title: 'Rose Gold Shades', price: 22, oldPrice: 45, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500', category: 'Her' },
  { id: '16', title: 'Leather Wallet', price: 20, oldPrice: 40, image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=500', category: 'Him' },
  { id: '17', title: 'Special Speaker', price: 44, oldPrice: 89, image: 'https://images.unsplash.com/photo-1608156639585-34a0a59eeef9?w=500', category: 'Gadgets' },
  { id: '4', title: 'Luxury Bag', price: 105, oldPrice: 210, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500', category: 'Her' },
];

export default function ValentineScreen() {
  const router = useRouter();

  const renderSaleItem = ({ item }) => (
    <Pressable 
      style={styles.card} 
      onPress={() => router.push({
        pathname: `/product/${item.id}`,
        params: { title: item.title, price: item.price, image: item.image, rating: '4.9' }
      })}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.image }} style={styles.image} />
        <View style={styles.saleBadge}>
          <Text style={styles.saleBadgeText}>-50%</Text>
        </View>
        <Pressable style={styles.favCircle}>
          <Ionicons name="heart" size={18} color="#FF4B60" />
        </Pressable>
      </View>
      
      <View style={styles.info}>
        <Text style={styles.categoryText}>{item.category}</Text>
        <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.currentPrice}>${item.price}</Text>
          <Text style={styles.oldPrice}>${item.oldPrice}</Text>
        </View>
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="dark-content" />

      {/* --- MODERN MINIMAL HEADER --- */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.iconButton}>
          <Ionicons name="chevron-back" size={24} color="#1A1A1A" />
        </Pressable>
        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>Valentine's Edit</Text>
          <Text style={styles.headerSubtitle}>Celebrate with Love</Text>
        </View>
        <Pressable style={styles.iconButton}>
          <Ionicons name="search-outline" size={22} color="#1A1A1A" />
        </Pressable>
      </View>

      <FlatList
        data={VALENTINE_ITEMS}
        renderItem={renderSaleItem}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.promoBanner}>
            <View style={styles.promoIcon}>
              <Ionicons name="gift" size={20} color="#fff" />
            </View>
            <Text style={styles.promoText}>Free gift wrapping on all orders</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  
  // Header Styles
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingHorizontal: 20, 
    paddingVertical: 10,
    backgroundColor: '#fff'
  },
  iconButton: { 
    width: 44, height: 44, borderRadius: 22, 
    justifyContent: 'center', alignItems: 'center',
    backgroundColor: '#F8F8F8'
  },
  headerTextContainer: { alignItems: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '800', color: '#1A1A1A', letterSpacing: -0.5 },
  headerSubtitle: { fontSize: 11, color: '#FF4B60', fontWeight: '600', textTransform: 'uppercase', marginTop: 2 },

  // Promo Banner
  promoBanner: { 
    flexDirection: 'row', backgroundColor: '#1A1A1A', marginHorizontal: 20, 
    padding: 12, borderRadius: 16, alignItems: 'center', marginBottom: 25,
    shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, elevation: 4
  },
  promoIcon: { backgroundColor: '#FF4B60', padding: 6, borderRadius: 10 },
  promoText: { marginLeft: 12, color: '#fff', fontWeight: '500', fontSize: 13 },

  listContent: { paddingBottom: 40 },
  row: { justifyContent: 'space-between', paddingHorizontal: 20 },

  // Card Styles
  card: { 
    backgroundColor: '#fff', width: CARD_WIDTH, borderRadius: 24, marginBottom: 25,
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 15, elevation: 2
  },
  imageContainer: { width: '100%', height: CARD_WIDTH * 1.25, borderRadius: 24, overflow: 'hidden', backgroundColor: '#F9F9F9' },
  image: { width: '100%', height: '100%', resizeMode: 'cover' },
  
  saleBadge: { 
    position: 'absolute', top: 12, left: 12, backgroundColor: '#1A1A1A', 
    paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12 
  },
  saleBadgeText: { color: '#fff', fontSize: 10, fontWeight: '900' },
  
  favCircle: { 
    position: 'absolute', bottom: 12, right: 12, 
    backgroundColor: 'rgba(255,255,255,0.9)', width: 36, height: 36, 
    borderRadius: 18, justifyContent: 'center', alignItems: 'center',
    shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5, elevation: 3
  },

  info: { paddingVertical: 12, paddingHorizontal: 5 },
  categoryText: { fontSize: 10, color: '#A0A0A0', fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1 },
  title: { fontSize: 15, fontWeight: '600', color: '#1A1A1A', marginTop: 4 },
  priceRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  currentPrice: { fontSize: 17, fontWeight: '800', color: '#1A1A1A' },
  oldPrice: { fontSize: 12, color: '#BBB', textDecorationLine: 'line-through', marginLeft: 8 }
});