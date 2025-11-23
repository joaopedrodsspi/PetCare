import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function PetCard({ pet, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(pet)}>
      <Image source={{ uri: pet.photo }} style={styles.photo} />
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{pet.name}</Text>
        <Text style={styles.sub}>{pet.species} • {pet.breed}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 10,
  },
  photo: { width: 64, height: 64, borderRadius: 12, marginRight: 12 },
  name: { fontSize: 18, color: '#4A55A2', fontFamily: 'Poppins_600SemiBold' },
  sub: { color: '#6b7280', marginTop: 4, fontFamily: 'Poppins_400Regular' }
});
