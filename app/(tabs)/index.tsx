import { StyleSheet, View, TextInput, Pressable, Image, FlatList, ImageBackground, StatusBar } from 'react-native';
import { Text } from '@react-navigation/elements';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, Link } from 'expo-router'; // Link add kiya hai

const PRODUCTS = [
  { id: '1', title: 'Nike Air Max', price: 120, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=500', rating: 4.5 },
  { id: '2', title: 'Smart Watch', price: 85, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=500', rating: 4.8 },
  { id: '3', title: 'Headphones', price: 150, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=500', rating: 4.2 },
  { id: '4', title: 'Leather Bag', price: 210, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=500', rating: 4.7 },
  { id: '5', title: 'Running Shoes', price: 95, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=500', rating: 4.3 },
  { id: '6', title: 'Casual Hoodie', price: 65, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=500', rating: 4.6 },
  { id: '7', title: 'Sunglasses', price: 45, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=500', rating: 4.4 },
  { id: '8', title: 'Gaming Mouse', price: 75, image: 'https://images.unsplash.com/photo-1527814050087-379371549a18?q=80&w=500', rating: 4.9 },
  { id: '9', title: 'Denim Jacket', price: 110, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=500', rating: 4.5 },
  { id: '10', title: 'Modern Sofa', price: 450, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=500', rating: 4.8 },
  { id: '11', title: 'Desk Lamp', price: 35, image: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?q=80&w=500', rating: 4.1 },
  { id: '12', title: 'Backpack', price: 55, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=500', rating: 4.3 },
  { id: '13', title: 'Coffee Maker', price: 180, image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?q=80&w=500', rating: 4.7 },
  { id: '14', title: 'Water Bottle', price: 25, image: 'https://images.unsplash.com/photo-1523362628742-0c582c5e214d?q=80&w=500', rating: 4.5 },
  { id: '15', title: 'Fragrance', price: 130, image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=500', rating: 4.6 },
  { id: '16', title: 'Leather Wallet', price: 40, image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=500', rating: 4.4 },
  { id: '17', title: 'Bluetooth Speaker', price: 89, image: 'https://images.unsplash.com/photo-1608156639585-34a0a59eeef9?q=80&w=500', rating: 4.7 },
  { id: '18', title: 'Sneakers', price: 115, image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=500', rating: 4.5 },
  { id: '19', title: 'Camera', price: 599, image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=500', rating: 4.9 },
  { id: '20', title: 'Winter Scarf', price: 20, image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?q=80&w=500', rating: 4.2 },
];

export default function HomeScreen() {
  const router = useRouter(); 

  const navigateToValentine = () => {
    // Microtask error se bachne ke liye setTimeout use kiya
    setTimeout(() => {
      router.push('/sale/valentine');
    }, 0);
  };

  const renderProduct = ({ item }) => (
    <Pressable 
      style={styles.card} 
      onPress={() => router.push({
        pathname: `/product/${item.id}`,
        params: { title: item.title, price: item.price, image: item.image, rating: item.rating }
      })}
    >
      <Image source={{ uri: item.image }} style={styles.productImage} />
      <View style={styles.favoriteBtn}>
        <Ionicons name="heart-outline" size={18} color="black" />
      </View>
      <View style={styles.cardInfo}>
        <Text style={styles.productTitle}>{item.title}</Text>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={14} color="#FFD700" />
          <Text style={styles.ratingText}>{item.rating}</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.productPrice}>${item.price}</Text>
          <Pressable style={styles.addBtn} onPress={(e) => {
            e.stopPropagation();
            console.log("Added to cart");
          }}>
            <Ionicons name="add" size={20} color="white" />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <FlatList
        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <View>
                <Text style={styles.welcomeText}>Explore</Text>
                <Text style={styles.userName}>Modern Collection</Text>
              </View>
              <Pressable style={styles.iconBtn}
              onPress={() => router.push('./cart')}
              >
                <Ionicons name="cart-outline" size={24} color="black" />
              </Pressable>
            </View>

            <View style={styles.searchSection}>
              <View style={styles.searchBar}>
                <Ionicons name="search" size={20} color="#888" />
                <TextInput placeholder="Search brand, product..." style={styles.input} />
              </View>
            </View>

            {/* --- VALENTINE BANNER --- */}
            <View style={styles.bannerContainer}>
              <ImageBackground 
                source={{ uri: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=600' }} 
                style={styles.bannerBackground}
                imageStyle={{ borderRadius: 20 }}
              >
                <View style={styles.bannerOverlay}>
                  <Text style={styles.bannerTitle}>Valentine's Sale ❤️</Text>
                  <Text style={styles.bannerSubtitle}>Get 50% Off on Gifts</Text>
                  
                  {/* Option 1: Using Link (Most Stable for Expo Router) */}
                  <Link href="/sale/valentine" asChild>
                    <Pressable style={styles.bannerBtn}>
                      <Text style={styles.bannerBtnText}>Shop Now</Text>
                    </Pressable>
                  </Link>
                </View>
              </ImageBackground>
            </View>

            <Text style={styles.sectionTitle}>Popular Products</Text>
          </>
        }
        data={PRODUCTS}
        renderItem={renderProduct}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginTop: 10 },
  welcomeText: { fontSize: 16, color: '#888' },
  userName: { fontSize: 24, fontWeight: 'bold' },
  iconBtn: { padding: 10, backgroundColor: '#f5f5f5', borderRadius: 12 },
  searchSection: { paddingHorizontal: 20, marginVertical: 20 },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f1f1f1', paddingHorizontal: 15, borderRadius: 15, height: 55 },
  input: { marginLeft: 10, flex: 1, fontSize: 16 },
  
  bannerContainer: { paddingHorizontal: 20, marginBottom: 20 },
  bannerBackground: { width: '100%', height: 160, overflow: 'hidden' },
  bannerOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.3)', padding: 20, justifyContent: 'center' },
  bannerTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  bannerSubtitle: { color: '#fff', fontSize: 16, marginVertical: 5 },
  bannerBtn: { backgroundColor: '#FF4B60', paddingVertical: 8, paddingHorizontal: 15, borderRadius: 10, alignSelf: 'flex-start', marginTop: 10 },
  bannerBtnText: { color: '#fff', fontWeight: 'bold' },

  sectionTitle: { fontSize: 20, fontWeight: 'bold', paddingHorizontal: 20, marginBottom: 15 },
  row: { justifyContent: 'space-between', paddingHorizontal: 20 },
  card: { backgroundColor: '#fff', width: '47%', borderRadius: 20, marginBottom: 20, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 },
  productImage: { width: '100%', height: 160, borderTopLeftRadius: 20, borderTopRightRadius: 20, resizeMode: 'cover' },
  favoriteBtn: { position: 'absolute', top: 10, right: 10, backgroundColor: 'rgba(255,255,255,0.8)', padding: 6, borderRadius: 10 },
  cardInfo: { padding: 12 },
  productTitle: { fontSize: 16, fontWeight: '600', color: '#333' },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  ratingText: { fontSize: 12, color: '#888', marginLeft: 4 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  productPrice: { fontSize: 18, fontWeight: 'bold', color: '#000' },
  addBtn: { backgroundColor: '#000', borderRadius: 10, padding: 4 },
});