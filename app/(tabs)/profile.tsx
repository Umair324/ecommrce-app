import React from 'react';
import { StyleSheet, View, Image, Pressable, ScrollView } from 'react-native';
import { Text } from '@react-navigation/elements';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const ORDER_STATUS = [
  { id: '1', title: 'To Pay', icon: 'wallet-outline' },
  { id: '2', title: 'To Ship', icon: 'package-variant-closed' },
  { id: '3', title: 'To Receive', icon: 'truck-delivery-outline' },
  { id: '4', title: 'To Review', icon: 'comment-edit-outline' },
];

const MENU_ITEMS = [
  { id: '1', title: 'My Messages', icon: 'email-outline', color: '#54a0ff' },
  { id: '2', title: 'Payment Methods', icon: 'credit-card-outline', color: '#5f27cd' },
  { id: '3', title: 'Vouchers', icon: 'ticket-percent-outline', color: '#ff9f43' },
  { id: '4', title: 'My Wishlist', icon: 'heart-outline', color: '#ee5253' },
  { id: '5', title: 'Help Center', icon: 'help-circle-outline', color: '#0abde3' },
  { id: '6', title: 'Settings', icon: 'cog-outline', color: '#222f3e' },
];

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header Section with Settings & Cart */}
      <View style={styles.headerIcons}>
        <Ionicons name="settings-outline" size={24} color="black" />
        <Ionicons name="cart-outline" size={24} color="black" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* User Info Section */}
        <View style={styles.userInfoSection}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200' }} 
            style={styles.avatar} 
          />
          <View style={styles.userDetails}>
            <Text style={styles.userName}>Shoaib Akhtar</Text>
            <Text style={styles.userEmail}>shoaib.dev@gmail.com</Text>
            <Pressable style={styles.editBadge}>
              <Text style={styles.editText}>Edit Profile</Text>
            </Pressable>
          </View>
        </View>

        {/* My Orders Section */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>My Orders</Text>
            <Text style={styles.viewAll}>View All {'>'}</Text>
          </View>
          <View style={styles.orderStatusGrid}>
            {ORDER_STATUS.map((item) => (
              <View key={item.id} style={styles.statusItem}>
                <MaterialCommunityIcons name={item.icon} size={28} color="#444" />
                <Text style={styles.statusText}>{item.title}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Account Menu Grid */}
        <View style={styles.menuContainer}>
          {MENU_ITEMS.map((item) => (
            <Pressable key={item.id} style={styles.menuItem}>
              <View style={[styles.menuIconBox, { backgroundColor: item.color + '15' }]}>
                <MaterialCommunityIcons name={item.icon} size={24} color={item.color} />
              </View>
              <Text style={styles.menuText}>{item.title}</Text>
              <Ionicons name="chevron-forward" size={16} color="#ccc" />
            </Pressable>
          ))}
        </View>

        {/* Logout Button */}
        <Pressable style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Logout</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  headerIcons: { flexDirection: 'row', justifyContent: 'flex-end', gap: 20, paddingHorizontal: 20, paddingVertical: 10 },
  
  userInfoSection: { flexDirection: 'row', alignItems: 'center', padding: 20, marginBottom: 10 },
  avatar: { width: 80, height: 80, borderRadius: 40, borderWidth: 3, borderColor: '#fff' },
  userDetails: { marginLeft: 20 },
  userName: { fontSize: 22, fontWeight: 'bold', color: '#222' },
  userEmail: { fontSize: 14, color: '#888', marginBottom: 8 },
  editBadge: { backgroundColor: '#ff4d2d', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20, alignSelf: 'flex-start' },
  editText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },

  sectionCard: { backgroundColor: '#fff', marginHorizontal: 15, borderRadius: 15, padding: 15, elevation: 2, marginBottom: 15 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold' },
  viewAll: { fontSize: 12, color: '#888' },
  
  orderStatusGrid: { flexDirection: 'row', justifyContent: 'space-between' },
  statusItem: { alignItems: 'center' },
  statusText: { fontSize: 12, color: '#444', marginTop: 8 },

  menuContainer: { backgroundColor: '#fff', marginHorizontal: 15, borderRadius: 15, paddingVertical: 10, elevation: 2 },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 15 },
  menuIconBox: { width: 40, height: 40, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  menuText: { flex: 1, fontSize: 15, color: '#333', fontWeight: '500' },

  logoutBtn: { margin: 25, padding: 15, backgroundColor: '#fff', borderRadius: 15, alignItems: 'center', borderWidth: 1, borderColor: '#ff4d2d' },
  logoutText: { color: '#ff4d2d', fontWeight: 'bold', fontSize: 16 }
});