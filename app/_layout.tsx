import { Stack } from 'expo-router';
import { CartProvider } from '../context/CartContext';
import { View, Text, Image } from 'react-native';
import styles from '../styles/HomeStyles';

function CustomHeader() {
  return (
    <View style={styles.headerBox}>
      <View style={styles.headerRow}>
        <Image
          source={require('../assets/logo.png')}
          style={styles.logo}
        />
        <Text style={styles.appName}>Foodster</Text>
      </View>
      <Text style={styles.tagline}>Fresh food, fast delivery</Text>
    </View>
  );
}

export default function Layout() {
  return (
    <CartProvider>
      <Stack
        screenOptions={{
          header: () => <CustomHeader />
        }}
      />
    </CartProvider>
  );
}