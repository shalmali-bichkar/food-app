import React, { useEffect, useState, useContext } from 'react';
import { View, FlatList, ActivityIndicator, Button, Text, Image } from 'react-native';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { CartContext } from '../context/CartContext';
import { useRouter } from 'expo-router';
import FoodItem from '../components/FoodItem';
import styles from '../styles/HomeStyles';

export default function Home() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);
  const router = useRouter();

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "menu"), (snapshot) => {
      const items = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setMenu(items);
      setLoading(false);
    });

    return unsub;
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#ff6b6b" />
      </View>
    );
  }

  return (
    <FlatList
      data={menu}
      keyExtractor={item => item.id}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ padding: 16, paddingBottom: 20 }}

      renderItem={({ item }) => (
        <FoodItem item={item} onAdd={() => addToCart(item)} />
      )}

      // 🔽 CART BUTTON AT BOTTOM
      ListFooterComponent={
        <View style={{ marginTop: 10 }}>
          <Button title="Go to Cart" onPress={() => router.push('/cart')} />
        </View>
      }
    />
  );
}