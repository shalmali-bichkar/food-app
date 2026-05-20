import { View, Text, Image, TouchableOpacity, } from 'react-native';
import styles from '../styles/FoodItemStyles';


export default function FoodItem({ item, onAdd }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.desc}>{item.description}</Text>

        <View style={styles.row}>
          <Text style={styles.price}>₹{item.price}</Text>

          <TouchableOpacity style={styles.button} onPress={onAdd}>
            <Text style={styles.btnText}>Add</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

