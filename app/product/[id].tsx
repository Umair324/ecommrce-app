import React, { useState, useRef } from 'react';
import { StyleSheet, View, Image, Pressable, ScrollView, Dimensions, Animated, StatusBar, FlatList } from 'react-native';
import { Text } from '@react-navigation/elements';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router'; 
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import BuyNowBar from '../../components/BuyNowBar'; 

const { width, height } = Dimensions.get('window');

const COLORS = [
  { id: '1', hex: '#FF4D2D' },
  { id: '2', hex: '#2D3436' },
  { id: '3', hex: '#0984E3' },
];

export default function ProductDetails() {
  // HomeScreen se image receive ki
  const { title, price, image, rating } = useLocalSearchParams();
  const router = useRouter();

  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState(COLORS[0].id);
  const [isFavorite, setIsFavorite] = useState(false); 
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isBuying, setIsBuying] = useState(false); 

  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];
  const slideAnim = useRef(new Animated.Value(height)).current;

  // Hardcoded images ki jagah ab clicked product ki image array mein jayegi
  const currentProductImages = image ? [image, image, image] : [];

  const openBuyNow = () => {
    setIsBuying(true);
    Animated.spring(slideAnim, { toValue: height * 0.1, useNativeDriver: true, friction: 8 }).start();
  };

  const closeBuyNow = () => {
    Animated.timing(slideAnim, { toValue: height, duration: 300, useNativeDriver: true }).start(() => setIsBuying(false));
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="dark-content" />
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.iconBtn}>
            <Ionicons name="chevron-back" size={24} color="black" />
          </Pressable>
          
          <View style={styles.headerActions}>
            <Pressable onPress={() => setIsFavorite(!isFavorite)} style={styles.iconBtn}>
              <Ionicons 
                name={isFavorite ? "heart" : "heart-outline"} 
                size={24} 
                color={isFavorite ? "#FF4D2D" : "black"} 
              />
            </Pressable>
            <Pressable style={[styles.iconBtn, { marginLeft: 10 }]}>
              <Ionicons name="share-social-outline" size={22} color="black" />
            </Pressable>
          </View>
        </View>

        <View style={styles.carouselContainer}>
          <FlatList
            data={currentProductImages} // Dynamic images yahan use ho rahi hain
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) => {
              const index = Math.round(e.nativeEvent.contentOffset.x / width);
              setActiveImageIndex(index);
            }}
            renderItem={({ item }) => (
              <Image source={{ uri: item }} style={styles.carouselImage} />
            )}
          />
          <View style={styles.dotContainer}>
            {currentProductImages.map((_, i) => (
              <View key={i} style={[styles.dot, activeImageIndex === i && styles.activeDot]} />
            ))}
          </View>
        </View>

        <View style={styles.detailsSection}>
          <View style={styles.titleRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.category}>Premium Sneakers</Text>
              <Text style={styles.title}>{title}</Text>
            </View>
            <View style={styles.ratingBadge}>
              <Ionicons name="star" size={14} color="#FFD700" />
              <Text style={styles.ratingText}>{rating || "4.8"}</Text>
            </View>
          </View>

          <Text style={styles.price}>${Number(price).toFixed(2)}</Text>

          <Text style={styles.sectionTitle}>Available Colors</Text>
          <View style={styles.colorRow}>
            {COLORS.map((color) => (
              <Pressable 
                key={color.id}
                onPress={() => setSelectedColor(color.id)}
                style={[
                  styles.colorOutline,
                  selectedColor === color.id && { borderColor: '#000' }
                ]}
              >
                <View style={[styles.colorCircle, { backgroundColor: color.hex }]} />
              </Pressable>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Select Size</Text>
          <View style={styles.sizeContainer}>
            {sizes.map((size) => (
              <Pressable 
                key={size} 
                onPress={() => setSelectedSize(size)}
                style={[styles.sizeBubble, selectedSize === size && styles.activeSizeBubble]}
              >
                <Text style={[styles.sizeText, selectedSize === size && styles.activeSizeText]}>{size}</Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>
            Elevate your style with the {title}. Designed for the modern athlete, combining performance tech with street-ready aesthetics.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.priceContainer}>
          <Text style={styles.totalLabel}>Price</Text>
          <Text style={styles.footerPrice}>${Number(price).toFixed(2)}</Text>
        </View>
        <Pressable style={styles.buyBtn} onPress={openBuyNow}>  
          <Text style={styles.buyBtnText}>Buy Now</Text>
        </Pressable>
      </View>

      {isBuying && (
        <>
          <Pressable style={styles.overlay} onPress={closeBuyNow} />
          <Animated.View style={[styles.sheetContainer, { transform: [{ translateY: slideAnim }] }]}>
            <BuyNowBar onClose={closeBuyNow} totalPrice={Number(price)} />
          </Animated.View>
        </>
      )}
    </SafeAreaView>
  );
}

// Styles same hain, koi change nahi kiya gaya
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 20, 
    position: 'absolute',
    top: 50, 
    width: '100%',
    zIndex: 100 
  },
  headerActions: { flexDirection: 'row' },
  iconBtn: { 
    width: 45, 
    height: 45, 
    backgroundColor: 'rgba(255, 255, 255, 0.9)', 
    borderRadius: 15, 
    justifyContent: 'center', 
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  carouselContainer: { height: 420, width: width, backgroundColor: '#F2F2F2' },
  carouselImage: { width: width, height: 420, resizeMode: 'cover' },
  dotContainer: { flexDirection: 'row', position: 'absolute', bottom: 30, alignSelf: 'center' },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#BBB', marginHorizontal: 4 },
  activeDot: { width: 20, backgroundColor: '#000' },
  detailsSection: { padding: 25, backgroundColor: '#fff', marginTop: -30, borderTopLeftRadius: 30, borderTopRightRadius: 30 },
  category: { fontSize: 13, color: '#888', fontWeight: '600', textTransform: 'uppercase', marginBottom: 4 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 26, fontWeight: '800', color: '#1A1A1A' },
  ratingBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF9E5', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  ratingText: { marginLeft: 5, fontWeight: '700', fontSize: 14 },
  price: { fontSize: 24, fontWeight: '700', color: '#000', marginVertical: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginTop: 20, marginBottom: 12 },
  colorRow: { flexDirection: 'row', gap: 12 },
  colorOutline: { padding: 3, borderRadius: 20, borderWidth: 2, borderColor: 'transparent' },
  colorCircle: { width: 28, height: 28, borderRadius: 14 },
  sizeContainer: { flexDirection: 'row', gap: 10 },
  sizeBubble: { width: 48, height: 48, borderRadius: 12, borderWidth: 1, borderColor: '#F0F0F0', justifyContent: 'center', alignItems: 'center' },
  activeSizeBubble: { backgroundColor: '#000', borderColor: '#000' },
  sizeText: { fontWeight: '600', color: '#555' },
  activeSizeText: { color: '#fff' },
  description: { fontSize: 15, color: '#777', lineHeight: 24 },
  footer: { 
    position: 'absolute', bottom: 0, width: '100%', padding: 20, 
    flexDirection: 'row', backgroundColor: '#fff', 
    borderTopWidth: 1, borderColor: '#F5F5F5',
    paddingBottom: 35 
  },
  priceContainer: { flex: 1 },
  totalLabel: { color: '#999', fontSize: 12, fontWeight: '700' },
  footerPrice: { fontSize: 24, fontWeight: '900' },
  buyBtn: { backgroundColor: '#000', paddingVertical: 16, paddingHorizontal: 35, borderRadius: 18 },
  buyBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.4)', zIndex: 15 },
  sheetContainer: { position: 'absolute', left: 0, right: 0, bottom: 0, height: height * 0.9, zIndex: 20 }
});