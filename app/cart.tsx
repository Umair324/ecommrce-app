import React, { useState } from 'react';
import { StyleSheet, View, FlatList, Image, Pressable, Animated } from 'react-native';
import { Text } from '@react-navigation/elements';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Route } from 'expo-router/build/Route';
import BuyNowBar from '@/components/BuyNowBar';

export default function CartScreen() {
  const [isBuyNowOpen, setIsBuyNowOpen] = useState(false);
  const router = useRouter();
  
  // Real State for Functionality
  const [items, setItems] = useState([
    { id: '1', title: 'Nike Air Max', price: 120, qty: 1, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=500' },
    { id: '2', title: 'Smart Watch', price: 85, qty: 2, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=500' },
  ]);

  // --- Logic Functions ---

  const updateQty = (id, action) => {
    setItems(prevItems =>
      prevItems.map(item => {
        if (item.id === id) {
          let newQty = action === 'add' ? item.qty + 1 : item.qty - 1;
          return { ...item, qty: Math.max(1, newQty) }; // Quantity 1 se niche nahi jayegi
        }
        return item;
      })
    );
  };

  const removeItem = (id) => {
    setItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const calculateTotal = () => {
    return items.reduce((total, item) => total + (item.price * item.qty), 0);
  };

  // --- UI Components ---

  const renderItem = ({ item }) => (
    <View style={styles.cartItem}>
      <Image source={{ uri: item.image }} style={styles.image} />
      
      <View style={styles.details}>
        <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.price}>${item.price}</Text>
        
        <View style={styles.qtyRow}>
          <View style={styles.stepper}>
            <Pressable onPress={() => updateQty(item.id, 'sub')} style={styles.stepBtn}>
              <Ionicons name="remove" size={16} color="black" />
            </Pressable>
            <Text style={styles.qtyText}>{item.qty}</Text>
            <Pressable onPress={() => updateQty(item.id, 'add')} style={styles.stepBtn}>
              <Ionicons name="add" size={16} color="black" />
            </Pressable>
          </View>
        </View>
      </View>

      <Pressable onPress={() => removeItem(item.id)} style={styles.deleteBtn}>
        <Ionicons name="trash-outline" size={20} color="#FF4B60" />
      </Pressable>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color="black" />
        </Pressable>
        <Text style={styles.headerTitle}>My Cart</Text>
        <Text style={styles.itemCount}>{items.length} Items</Text>
      </View>

      {items.length > 0 ? (
        <>
          <FlatList
            data={items}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            contentContainerStyle={{ padding: 20 }}
            showsVerticalScrollIndicator={false}
          />

          {/* Checkout Section */}
          <View style={styles.footer}>
            <View style={styles.summaryCard}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Subtotal</Text>
                <Text style={styles.summaryValue}>${calculateTotal()}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Shipping</Text>
                <Text style={styles.freeText}>FREE</Text>
              </View>
              <View style={[styles.summaryRow, { marginTop: 10, borderTopWidth: 1, borderColor: '#f0f0f0', paddingTop: 10 }]}>
                <Text style={styles.totalLabel}>Total Amount</Text>
                <Text style={styles.totalValue}>${calculateTotal()}</Text>
              </View>

              <Pressable style={styles.checkoutBtn}
               onPress={() => router.push('/')}>
                <Text style={styles.checkoutText}>Checkout Now</Text>
                <View style={styles.arrowCircle}>
                  <Ionicons name="arrow-forward" size={18} color="black" />
                </View>
              </Pressable>
            </View>
          </View>
        </>
      ) : (
        <View style={styles.emptyCart}>
          <Ionicons name="cart-outline" size={100} color="#E0E0E0" />
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Pressable style={styles.shopNowBtn} onPress={() => router.replace('/')}>
            <Text style={styles.shopNowText}>Shop Now</Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FB' },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingHorizontal: 20, 
    paddingVertical: 15,
    backgroundColor: '#fff' 
  },
  backBtn: { padding: 8, backgroundColor: '#F1F1F1', borderRadius: 12 },
  headerTitle: { fontSize: 20, fontWeight: 'bold' },
  itemCount: { fontSize: 14, color: '#888' },
  
  cartItem: { 
    flexDirection: 'row', 
    backgroundColor: '#fff', 
    padding: 12, 
    borderRadius: 20, 
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2
  },
  image: { width: 90, height: 90, borderRadius: 15, backgroundColor: '#f0f0f0' },
  details: { flex: 1, marginLeft: 15, justifyContent: 'center' },
  title: { fontSize: 16, fontWeight: '600', color: '#1A1A1A' },
  price: { fontSize: 15, color: '#888', marginVertical: 4 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  stepper: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#F1F1F1', 
    borderRadius: 10,
    padding: 4 
  },
  stepBtn: { padding: 5, backgroundColor: '#fff', borderRadius: 8 },
  qtyText: { marginHorizontal: 15, fontWeight: 'bold', fontSize: 14 },
  deleteBtn: { padding: 10 },

  footer: { padding: 20 },
  summaryCard: { 
    backgroundColor: '#fff', 
    padding: 20, 
    borderRadius: 25,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 5
  },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  summaryLabel: { color: '#888', fontSize: 14 },
  summaryValue: { fontWeight: '600', fontSize: 14 },
  freeText: { color: '#4CAF50', fontWeight: 'bold' },
  totalLabel: { fontSize: 16, fontWeight: 'bold' },
  totalValue: { fontSize: 20, fontWeight: 'bold', color: '#000' },
  
  checkoutBtn: { 
    backgroundColor: '#000', 
    flexDirection: 'row', 
    height: 60, 
    borderRadius: 20, 
    alignItems: 'center', 
    justifyContent: 'center', 
    marginTop: 20 
  },
  checkoutText: { color: '#fff', fontSize: 16, fontWeight: 'bold', marginRight: 10 },
  arrowCircle: { backgroundColor: '#fff', padding: 5, borderRadius: 50 },

  emptyCart: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyTitle: { fontSize: 18, color: '#888', marginTop: 10 },
  shopNowBtn: { marginTop: 20, backgroundColor: '#000', paddingHorizontal: 30, paddingVertical: 12, borderRadius: 15 },
  shopNowText: { color: '#fff', fontWeight: 'bold' }
});