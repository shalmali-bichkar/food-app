import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { CartContext } from '../context/CartContext';
import styles from '../styles/CartItemStyles';

export default function CartScreen({ navigation }) {
  const { cart, total } = useContext(CartContext);

  return (
    <View style={styles.screen}>
      
      <Text style={styles.title}>Your Cart</Text>

      {cart.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.empty}>Your cart is empty</Text>
          <Text style={styles.emptySub}>
            Add items to get started
          </Text>
        </View>
      ) : (
        <FlatList
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
          data={cart}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              
              <View style={styles.left}>
                <Text numberOfLines={1} style={styles.name}>
                  {item.name}
                </Text>
                <Text style={styles.details}>
                  ₹{item.price} × {item.qty}
                </Text>
              </View>

              <Text style={styles.totalItem}>
                ₹{item.price * item.qty}
              </Text>

            </View>
          )}
        />
      )}

      {cart.length > 0 && (
        <View style={styles.footer}>
          
          <View>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.total}>₹{total}</Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.button}
            onPress={() => navigation.navigate("Order")}
          >
            <Text style={styles.buttonText}>Place Order</Text>
          </TouchableOpacity>

        </View>
      )}
    </View>
  );
}