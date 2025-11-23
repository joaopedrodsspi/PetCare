import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image } from 'react-native';

const pets = [
  { id: '1', nome: 'Rex', especie: 'Cachorro', raca: 'Golden Retriever', imagem: require('../assets/dog.png') },
];

export default function DashboardScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Olá, João!</Text>

      <FlatList
        data={pets}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('PetDetails', { pet: item })}>
            <Image source={item.imagem} style={styles.petImage} />
            <View>
              <Text style={styles.petName}>{item.nome}</Text>
              <Text style={styles.petInfo}>{item.especie}, {item.raca}</Text>
            </View>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('AddPet')}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5', padding: 20 },
  header: { fontSize: 22, color: '#4A55A2', fontWeight: 'bold', marginBottom: 15 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 10, borderRadius: 10, marginBottom: 10 },
  petImage: { width: 60, height: 60, borderRadius: 30, marginRight: 10 },
  petName: { fontSize: 18, color: '#4A55A2', fontWeight: 'bold' },
  petInfo: { color: '#777' },
  fab: { position: 'absolute', bottom: 20, right: 20, backgroundColor: '#FF8C42', borderRadius: 50, width: 60, height: 60, justifyContent: 'center', alignItems: 'center' },
  fabText: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
});
