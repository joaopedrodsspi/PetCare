import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';

export default function AddConsultationScreen({ navigation }) {
  const [motivo, setMotivo] = useState('');
  const [local, setLocal] = useState('');
  const [data, setData] = useState('');

  const handleSave = () => {
    if (!motivo || !local || !data) {
      Alert.alert('Erro', 'Preencha todos os campos!');
      return;
    }

    Alert.alert('Sucesso', 'Consulta agendada com sucesso!');

    // ✅ Corrigido: vai direto para HomeTabs -> Pets
    navigation.navigate('HomeTabs', { screen: 'Pets' });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Agendar Nova Consulta</Text>

      <TextInput placeholder="Motivo" value={motivo} onChangeText={setMotivo} style={styles.input}/>
      <TextInput placeholder="Local da Consulta" value={local} onChangeText={setLocal} style={styles.input}/>
      <TextInput placeholder="Data (ex: 01/12/2025)" value={data} onChangeText={setData} style={styles.input}/>

      <TouchableOpacity style={styles.btn} onPress={handleSave}>
        <Text style={styles.btnText}>SALVAR CONSULTA</Text>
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
