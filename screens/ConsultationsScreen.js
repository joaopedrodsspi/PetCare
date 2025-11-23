import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

const consultas = [
  { id: '1', motivo: 'Check-up Anual', local: 'VetClinic', data: '01/12/2025' },
  { id: '2', motivo: 'Revisão de Vacina', local: 'Pet+ Saúde', data: '10/02/2026' },
];

export default function ConsultationsScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Consultas do Rex</Text>

      <FlatList
        data={consultas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.motivo}>{item.motivo}</Text>
            <Text style={styles.info}>Local: {item.local}</Text>
            <Text style={styles.info}>Data: {item.data}</Text>
          </View>
        )}
      />

      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('AddConsultation')}>
        <Text style={styles.btnText}>AGENDAR NOVA CONSULTA</Text>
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
  motivo: { color: '#4A55A2', fontWeight: 'bold', fontSize: 16 },
  info: { color: '#777' },
  btn: { backgroundColor: '#FF8C42', padding: 14, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  btnText: { color: '#fff', fontWeight: 'bold' },
  menuBtn: { backgroundColor: '#A0D2EB', padding: 12, borderRadius: 10, alignItems: 'center', marginTop: 20 },
  menuText: { color: '#4A55A2', fontWeight: 'bold' },
});
