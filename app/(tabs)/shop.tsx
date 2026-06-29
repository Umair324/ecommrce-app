import React, { useState } from 'react';
import { StyleSheet, View, FlatList, Image, Pressable, ScrollView, Dimensions, ImageBackground } from 'react-native';
import { Text } from '@react-navigation/elements';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

const CATEGORIES = [
  { id: '1', name: 'All', icon: 'apps' },
  { id: '2', name: 'Shoes', icon: 'shoe-sneaker' },
  { id: '3', name: 'Bags', icon: 'bag-personal' },
  { id: '4', name: 'Watches', icon: 'watch' },
  { id: '5', name: 'Clothing', icon: 'tshirt-crew' },
];

// Home screen wala same data
const SHOP_DATA = [
  { id: '1', title: 'Jordan Retro High', price: 190, cat: 'Shoes', img: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400', stock: 'In Stock', rating: 4.8 },
  { id: '2', title: 'Luxury Tote Bag', price: 45, cat: 'Bags', img: 'https://images.unsplash.com/photo-1544816153-12ad5d7133a2?w=400', stock: 'Low Stock', rating: 4.5 },
  { id: '3', title: 'Rolex Datejust Gold', price: 1200, cat: 'Watches', img: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400', stock: 'Premium', rating: 4.9 },
  { id: '4', title: 'Urban Hoodie', price: 65, cat: 'Clothing', img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400', stock: 'New', rating: 4.6 },
  { id: '5', title: 'Nike Air Max', price: 120, cat: 'Shoes', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', stock: 'In Stock', rating: 4.7 },
  { id: '6', title: 'Leather Backpack', price: 85, cat: 'Bags', img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', stock: 'In Stock', rating: 4.3 },
  { id: '7', title: 'Apple Watch S9', price: 399, cat: 'Watches', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', stock: 'Best Seller', rating: 4.9 },
  { id: '8', title: 'Cotton T-Shirt', price: 25, cat: 'Clothing', img: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=400', stock: 'New', rating: 4.2 },
  { id: '9', title: 'Adidas Ultraboost', price: 180, cat: 'Shoes', img: 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=400', stock: 'In Stock', rating: 4.8 },
  { id: '10', title: 'Designer Clutch', price: 150, cat: 'Bags', img: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=400', stock: 'Limited', rating: 4.4 },
  { id: '11', title: 'Casio G-Shock', price: 99, cat: 'Watches', img: 'https://images.unsplash.com/photo-1547996160-81dfa63595dd?w=400', stock: 'In Stock', rating: 4.7 },
  { id: '12', title: 'Denim Jacket', price: 80, cat: 'Clothing', img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400', stock: 'In Stock', rating: 4.5 },
];

export default function ModernShopScreen() {
  const [activeTab, setActiveTab] = useState('All');
  const router = useRouter();

  // Filtering Logic
  const filteredData = activeTab === 'All' 
    ? SHOP_DATA 
    : SHOP_DATA.filter(item => item.cat === activeTab);

  const renderProduct = ({ item }) => (
    <Pressable 
      style={styles.productCard}
      onPress={() => router.push({
        pathname: `/product/${item.id}`,
        params: { title: item.title, price: item.price, image: item.img, rating: item.rating }
      })}
    >
      <Image source={{ uri: item.img }} style={styles.productImg} />
      <View style={styles.info}>
        <Text style={styles.stockText}>{item.stock}</Text>
        <Text style={styles.titleText} numberOfLines={1}>{item.title}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.priceText}>${item.price}</Text>
          <Pressable style={styles.addButton}>
            <Ionicons name="add" size={18} color="white" />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.topHeader}>
        <View>
          <Text style={styles.welcomeText}>Exclusive Deals</Text>
          <Text style={styles.headerTitle}>Explore</Text>
        </View>
        <Pressable style={styles.searchCircle}>
          <Ionicons name="search" size={20} color="#000" />
        </Pressable>
      </View>

      {/* Same Valentine Banner as Home */}
      <View style={styles.bannerContainer}>
        <ImageBackground 
          source={{ uri: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=600' }} 
          style={styles.bannerBackground}
          imageStyle={{ borderRadius: 20 }}
        >
          <View style={styles.bannerOverlay}>
            <Text style={styles.bannerTitle}>Love is in the Air ❤️</Text>
            <Text style={styles.bannerSubtitle}>Special 50% Discount</Text>
          </View>
        </ImageBackground>
      </View>

      <View style={styles.content}>
        {/* Sidebar Navigation */}
        <View style={styles.sidebar}>
          <ScrollView showsVerticalScrollIndicator={false}>
            {CATEGORIES.map((cat) => (
              <Pressable 
                key={cat.id} 
                onPress={() => setActiveTab(cat.name)} 
                style={[styles.sideItem, activeTab === cat.name && styles.activeSideItem]}
              >
                <MaterialCommunityIcons 
                  name={cat.icon} 
                  size={26} 
                  color={activeTab === cat.name ? '#ff4d2d' : '#888'} 
                />
                <Text style={[styles.sideText, activeTab === cat.name && styles.activeSideText]}>
                  {cat.name}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Product List Side */}
        <View style={styles.mainList}>
          <View style={styles.listHeader}>
            <Text style={styles.resultsText}>{activeTab} Items ({filteredData.length})</Text>
            <Ionicons name="filter-outline" size={20} color="#666" />
          </View>

          <FlatList
            data={filteredData}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            renderItem={renderProduct}
            contentContainerStyle={{ paddingBottom: 100 }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  topHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 10, paddingBottom: 15 },
  welcomeText: { fontSize: 12, color: '#ff4d2d', fontWeight: '700', textTransform: 'uppercase' },
  headerTitle: { fontSize: 28, fontWeight: '900', color: '#1a1a1a' },
  searchCircle: { width: 45, height: 45, borderRadius: 22, backgroundColor: '#f5f5f5', justifyContent: 'center', alignItems: 'center' },

  bannerContainer: { paddingHorizontal: 20, marginBottom: 15 },
  bannerBackground: { width: '100%', height: 100, overflow: 'hidden' },
  bannerOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.3)', padding: 15, justifyContent: 'center', borderRadius: 20 },
  bannerTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  bannerSubtitle: { color: '#fff', fontSize: 12, opacity: 0.9 },

  content: { flex: 1, flexDirection: 'row' },
  sidebar: { width: 85, backgroundColor: '#f9f9f9', borderRightWidth: 1, borderRightColor: '#eee' },
  sideItem: { height: 95, justifyContent: 'center', alignItems: 'center' },
  activeSideItem: { backgroundColor: '#fff', borderLeftWidth: 4, borderLeftColor: '#ff4d2d' },
  sideText: { fontSize: 10, color: '#888', marginTop: 6, fontWeight: '700' },
  activeSideText: { color: '#000' },

  mainList: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 12 },
  listHeader: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, alignItems: 'center' },
  resultsText: { fontSize: 13, color: '#999', fontWeight: '600' },

  productCard: { backgroundColor: '#fff', borderRadius: 18, marginBottom: 12, flexDirection: 'row', padding: 8, borderWidth: 1, borderColor: '#f0f0f0' },
  productImg: { width: 85, height: 85, borderRadius: 12, backgroundColor: '#f9f9f9' },
  info: { flex: 1, marginLeft: 12, justifyContent: 'center' },
  stockText: { fontSize: 9, color: '#ff4d2d', fontWeight: '800', textTransform: 'uppercase', marginBottom: 2 },
  titleText: { fontSize: 14, fontWeight: '700', color: '#333' },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 },
  priceText: { fontSize: 16, fontWeight: '800', color: '#000' },
  addButton: { backgroundColor: '#000', width: 28, height: 28, borderRadius: 8, justifyContent: 'center', alignItems: 'center' }
});