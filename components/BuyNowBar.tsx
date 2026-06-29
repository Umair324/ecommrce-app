import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, Pressable, ScrollView, 
  Alert, ActivityIndicator, Dimensions 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function BuyNowBar({ onClose, totalPrice }: { onClose: () => void, totalPrice: number }) {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [address, setAddress] = useState('123 Business Avenue, Block 4, Karachi');
  const [loading, setLoading] = useState(false);
  const [isAgreed, setIsAgreed] = useState(true);

  const shippingFee = 10.00;
  const finalAmount = totalPrice + shippingFee;

  const handleEditAddress = () => {
    Alert.prompt(
      "Update Address",
      "Enter new shipping details:",
      [{ text: "Cancel", style: "cancel" }, { text: "Save",  }],
      "plain-text",
      address
    );
  };

  const handleFinalAction = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert(
        "Order Placed! 🎉",
        paymentMethod === 'cod' ? "Please pay at delivery." : "Payment successful.",
        [{ text: "Awesome", onPress: onClose }]
      );
    }, 2000);
  };

  return (
    <View style={styles.sheetContainer}>
      {/* 1. TOP INDICATOR */}
      <View style={styles.topBar}>
        <View style={styles.pullHandle} />
      </View>

      {/* 2. HEADER */}
      <View style={styles.header}>
        <Pressable onPress={onClose} style={styles.backButton}>
           <Ionicons name="chevron-back" size={22} color="#000" />
        </Pressable>
        <Text style={styles.headerTitle}>Order Confirmation</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        
        {/* SHIPPING */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Shipping Detail</Text>
          <Pressable onPress={handleEditAddress}><Text style={styles.editBtn}>Edit</Text></Pressable>
        </View>
        <View style={styles.infoCard}>
          <View style={styles.iconCircle}>
            <Ionicons name="map-outline" size={20} color="#000" />
          </View>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.infoLabel}>Delivery Address</Text>
            <Text style={styles.infoValue} numberOfLines={1}>{address}</Text>
          </View>
        </View>

        {/* PAYMENT OPTIONS */}
        <Text style={styles.sectionTitle}>Select Payment</Text>
        <View style={styles.paymentRow}>
          {[
            { id: 'card', icon: 'card-outline', label: 'Card' },
            { id: 'cod', icon: 'cash-outline', label: 'COD' },
            { id: 'apple', icon: 'logo-apple', label: 'Apple' }
          ].map((m) => (
            <Pressable 
              key={m.id}
              onPress={() => setPaymentMethod(m.id)}
              style={[styles.payOption, paymentMethod === m.id && styles.payOptionActive]}
            >
              <Ionicons name={m.icon as any} size={20} color={paymentMethod === m.id ? "#fff" : "#8E8E93"} />
              <Text style={[styles.payText, paymentMethod === m.id && styles.payTextActive]}>{m.label}</Text>
            </Pressable>
          ))}
        </View>

        {/* PRICE SUMMARY */}
        <View style={styles.priceBox}>
          <View style={styles.priceLine}>
            <Text style={styles.priceLabel}>Items Subtotal</Text>
            <Text style={styles.priceValue}>${totalPrice.toFixed(2)}</Text>
          </View>
          <View style={styles.priceLine}>
            <Text style={styles.priceLabel}>Standard Shipping</Text>
            <Text style={styles.priceValue}>${shippingFee.toFixed(2)}</Text>
          </View>
          <View style={styles.dashedLine} />
          <View style={styles.priceLine}>
            <Text style={styles.grandTotalLabel}>Grand Total</Text>
            <Text style={styles.grandTotalValue}>${finalAmount.toFixed(2)}</Text>
          </View>
        </View>

        {/* TERMS */}
        <Pressable style={styles.agreeRow} onPress={() => setIsAgreed(!isAgreed)}>
          <Ionicons name={isAgreed ? "checkbox" : "square-outline"} size={22} color={isAgreed ? "#000" : "#C7C7CC"} />
          <Text style={styles.agreeText}>I accept the order terms & conditions</Text>
        </Pressable>
      </ScrollView>

      {/* 3. CONFIRM PAYMENT AREA (FIXED BOTTOM) */}
      <View style={styles.footerArea}>
        <View style={styles.secureBadge}>
          <Ionicons name="shield-checkmark" size={14} color="#34C759" />
          <Text style={styles.secureText}>Secure 256-bit SSL Payment</Text>
        </View>

        <Pressable 
          style={[styles.confirmButton, (!isAgreed || loading) && { opacity: 0.6 }]} 
          onPress={handleFinalAction}
          disabled={!isAgreed || loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <View style={styles.confirmContent}>
              <Text style={styles.confirmLabel}>
                {paymentMethod === 'cod' ? 'CONFIRM ORDER' : 'CONFIRM PAYMENT'}
              </Text>
              <View style={styles.buttonDivider} />
              <Text style={styles.confirmPrice}>${finalAmount.toFixed(2)}</Text>
            </View>
          )}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sheetContainer: { 
    flex: 1, 
    backgroundColor: '#fff', 
    borderTopLeftRadius: 30, 
    borderTopRightRadius: 30,
  },
  topBar: { alignItems: 'center', paddingVertical: 10 },
  pullHandle: { width: 36, height: 4, backgroundColor: '#E5E5EA', borderRadius: 2 },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 20, 
    marginBottom: 10 
  },
  headerTitle: { fontSize: 18, fontWeight: '800', color: '#000' },
  backButton: { 
    width: 40, 
    height: 40, 
    borderRadius: 20, 
    backgroundColor: '#F2F2F7', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  
  // Content padding ko 300 kar diya taake button ke liye bohot jagah ho niche
  content: { paddingHorizontal: 20, paddingBottom: 300 },
  
  sectionHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginTop: 20, 
    marginBottom: 12 
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1C1C1E' },
  editBtn: { color: '#007AFF', fontWeight: '700' },
  
  infoCard: { 
    flexDirection: 'row', 
    backgroundColor: '#F8F8F8', 
    padding: 16, 
    borderRadius: 18, 
    alignItems: 'center' 
  },
  iconCircle: { 
    width: 38, 
    height: 38, 
    borderRadius: 12, 
    backgroundColor: '#fff', 
    justifyContent: 'center', 
    alignItems: 'center', 
    elevation: 1 
  },
  infoLabel: { fontSize: 12, color: '#8E8E93', fontWeight: '500' },
  infoValue: { fontSize: 14, fontWeight: '600', color: '#000', marginTop: 1 },

  paymentRow: { flexDirection: 'row', gap: 10, marginTop: 10, marginBottom: 25 },
  payOption: { 
    flex: 1, 
    height: 60, 
    borderRadius: 16, 
    backgroundColor: '#F2F2F7', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  payOptionActive: { backgroundColor: '#000' },
  payText: { fontSize: 12, fontWeight: '700', color: '#8E8E93', marginTop: 4 },
  payTextActive: { color: '#fff' },

  priceBox: { 
    padding: 20, 
    backgroundColor: '#FAFAFA', 
    borderRadius: 20, 
    borderWidth: 1, 
    borderColor: '#F2F2F7' 
  },
  priceLine: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  priceLabel: { color: '#8E8E93', fontWeight: '500' },
  priceValue: { fontWeight: '700', color: '#000' },
  dashedLine: { 
    height: 1, 
    borderTopWidth: 1, 
    borderColor: '#E5E5EA', 
    borderStyle: 'dashed', 
    marginVertical: 10 
  },
  grandTotalLabel: { fontSize: 17, fontWeight: '800' },
  grandTotalValue: { fontSize: 22, fontWeight: '900', color: '#000' },

  agreeRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 25 },
  agreeText: { color: '#8E8E93', fontSize: 13, fontWeight: '500' },

  // --- AB YE SECTION BOOTOM SE KAFI UPER HAI ---
  footerArea: { 
    position: 'absolute', 
    bottom: 80, // Isay 40 se barha kar 80 kar diya
    left: 0,
    right: 0,
    backgroundColor: '#fff', // Transparent se wapas white kar diya visibility ke liye
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    zIndex: 1000, 
    elevation: 20, 
  },
  secureBadge: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    gap: 5, 
    marginBottom: 10,
  },
  secureText: { fontSize: 11, color: '#34C759', fontWeight: '700' },
  confirmButton: { 
    backgroundColor: '#000', 
    height: 65, 
    borderRadius: 20, 
    justifyContent: 'center', 
    elevation: 5, 
    shadowColor: '#000', 
    shadowOpacity: 0.2, 
    shadowRadius: 10,
  },
  confirmContent: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 25 },
  confirmLabel: { flex: 1, color: '#fff', fontSize: 16, fontWeight: '900' },
  buttonDivider: { width: 1, height: 20, backgroundColor: 'rgba(255,255,255,0.3)', marginHorizontal: 15 },
  confirmPrice: { color: '#fff', fontSize: 18, fontWeight: '800' }
});
