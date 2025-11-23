import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';

export default function AddVaccineScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [data, setData] = useState('');

  const handleSave = () => {
    if (!nome || !data) {
      Alert.alert('Erro', 'Preencha todos os campos!');
      return;
    }

    Alert.alert('Sucesso', `Vacina "${nome}" adicionada com sucesso!`);

    // ✅ Corrigido: navega direto para HomeTabs -> Pets
    navigation.navigate('HomeTabs', { screen: 'Pets' });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Adicionar Nova Vacina</Text>

      <TextInput
        placeholder="Nome da Vacina"
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />

      <TextInput
        placeholder="Data (ex: 15/10/2025)"
        value={data}
        onChangeText={setData}
        style={styles.input}
      />

      <TouchableOpacity style={styles.btn} onPress={handleSave}>
        <Text style={styles.btnText}>SALVAR VACINA</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.menuBtn}
        onPress={() => navigation.navigate('HomeTabs', { screen: 'Pets' })}
      >
        <Text style={styles.menuText}>Ir para o Menu Inicial</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, backgroundColor:'#F5F5F5', padding:20 },
  title:{ fontSize:24, color:'#4A55A2', fontWeight:'bold', marginBottom:20 },
  input:{ backgroundColor:'#fff', borderRadius:10, padding:12, marginBottom:10, borderWidth:1, borderColor:'#ddd' },
  btn:{ backgroundColor:'#FF8C42', padding:14, borderRadius:10, alignItems:'center', marginTop:10 },
  btnText:{ color:'#fff', fontWeight:'bold' },
  menuBtn:{ backgroundColor:'#A0D2EB', padding:12, borderRadius:10, alignItems:'center', marginTop:20 },
  menuText:{ color:'#4A55A2', fontWeight:'bold' }
});
