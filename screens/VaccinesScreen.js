import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

const vacinas = [
  { id: '1', nome: 'Antirrábica - Reforço', data: '15/10/2025' },
  { id: '2', nome: 'V10 - Reforço', data: '22/11/2025' },
];

export default function VaccinesScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Vacinas do Rex</Text>

      <FlatList
        data={vacinas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.vacinaNome}>{item.nome}</Text>
            <Text style={styles.vacinaData}>Data: {item.data}</Text>
          </View>
        )}
      />

      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('AddVaccine')}>
        <Text style={styles.btnText}>ADICIONAR NOVA VACINA</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.menuBtn}
        onPress={() => navigation.getParent()?.navigate('HomeTabs', { screen: 'Pets' })}
      >
        <Text style={styles.menuText}>Ir para Menu Inicial</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5', padding: 20 },
  title: { fontSize: 24, color: '#4A55A2', fontWeight: 'bold', marginBottom: 20 },
  card: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#FF8C42',
  },
  vacinaNome: { color: '#4A55A2', fontWeight: 'bold', fontSize: 16 },
  vacinaData: { color: '#777' },
  btn: { backgroundColor: '#FF8C42', padding: 14, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  btnText: { color: '#fff', fontWeight: 'bold' },
  menuBtn: { backgroundColor: '#A0D2EB', padding: 12, borderRadius: 10, alignItems: 'center', marginTop: 20 },
  menuText: { color: '#4A55A2', fontWeight: 'bold' },
});
