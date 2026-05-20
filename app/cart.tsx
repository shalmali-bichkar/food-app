import { View, Text, Button } from 'react-native';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { useRouter } from 'expo-router';

export default function Cart() {
  const { cart, total } = useContext(CartContext);
  const router = useRouter();

  return (
    <View>
      {cart.map(item => (
        <Text key={item.id}>
          {item.name} x {item.qty}
        </Text>
      ))}

      <Text>Total: ₹{total}</Text>

      <Button title="Checkout" onPress={() => router.push('/order')} />
    </View>
  );
}