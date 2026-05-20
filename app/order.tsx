import { View, Text, Button, Alert } from 'react-native';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';

export default function Order() {
  const { cart, total } = useContext(CartContext);

  const placeOrder = async () => {
    await addDoc(collection(db, "orders"), {
      items: cart,
      total
    });

    Alert.alert("Success", "Order placed!");
  };

  return (
    <View>
      <Text>Total: ₹{total}</Text>
      <Button title="Confirm Order" onPress={placeOrder} />
    </View>
  );
}