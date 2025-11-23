import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';

export default function PetDetailsScreen({ navigation, route }) {
  const { pet } = route.params;

  return (
    <View style={styles.container}>
      <Image source={pet.imagem} style={styles.image} />
      <Text style={styles.name}>{pet.nome}</Text>
      <Text style={styles.info}>{pet.raca}, 5 anos, 30kg</Text>

      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Vaccines')}>
        <Text style={styles.cardTitle}>Ver Agenda de Vacinas</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Consultations')}>
        <Text style={styles.cardTitle}>Ver Agenda de Consultas</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuBtn} onPress={() => navigation.getParent()?.navigate('HomeTabs', { screen: 'Pets' })}>
        <Text style={styles.menuText}>Ir para Menu Inicial</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, alignItems:'center', backgroundColor:'#F5F5F5', padding:20 },
  image:{ width:120, height:120, borderRadius:60, marginBottom:10 },
  name:{ fontSize:24, color:'#4A55A2', fontWeight:'bold' },
  info:{ color:'#777', marginBottom:30 },
  card:{ backgroundColor:'#fff', padding:15, borderRadius:10, width:'100%', marginBottom:10, alignItems:'center' },
  cardTitle:{ color:'#4A55A2', fontWeight:'bold' },
  menuBtn:{ backgroundColor:'#A0D2EB', padding:12, borderRadius:10, marginTop:30 },
  menuText:{ color:'#4A55A2', fontWeight:'bold' },
});
