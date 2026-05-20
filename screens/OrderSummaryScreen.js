import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, FlatList, Alert } from 'react-native';
import { CartContext } from '../context/CartContext';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';
import styles from '../styles/OrderStyles';

export default function OrderSummaryScreen({ navigation }) {
  const { cart, total } = useContext(CartContext);

  const placeOrder = async () => {
    try {
      await addDoc(collection(db, "orders"), {
        items: cart,
        total,
        createdAt: new Date(),
      });

      Alert.alert("Success", "Order placed successfully!");
      navigation.navigate("Home");
    } catch (error) {
      Alert.alert("Error", "Something went wrong!");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🧾 Order Summary</Text>

      <FlatList
        data={cart}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.name}>
              {item.name} x {item.qty}
            </Text>
            <Text style={styles.price}>
              ₹{item.price * item.qty}
            </Text>
          </View>
        )}
      />

      <Text style={styles.total}>Total: ₹{total}</Text>

      <TouchableOpacity style={styles.button} onPress={placeOrder}>
        <Text style={styles.buttonText}>Confirm Order</Text>
      </TouchableOpacity>
    </View>
  );
}