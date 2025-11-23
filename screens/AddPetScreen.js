import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';

export default function AddPetScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [especie, setEspecie] = useState('');
  const [raca, setRaca] = useState('');
  const [idade, setIdade] = useState('');
  const [peso, setPeso] = useState('');

  const handleSave = () => {
    if (!nome || !especie) {
      Alert.alert('Erro', 'Preencha todos os campos obrigatórios!');
      return;
    }
    Alert.alert('Sucesso', `Pet ${nome} cadastrado com sucesso!`);
    navigation.getParent()?.navigate('HomeTabs', { screen: 'Pets' });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastrar Novo Pet</Text>

      <TextInput placeholder="Nome do Pet" value={nome} onChangeText={setNome} style={styles.input}/>
      <TextInput placeholder="Espécie" value={especie} onChangeText={setEspecie} style={styles.input}/>
      <TextInput placeholder="Raça" value={raca} onChangeText={setRaca} style={styles.input}/>
      <TextInput placeholder="Idade" value={idade} onChangeText={setIdade} style={styles.input}/>
      <TextInput placeholder="Peso" value={peso} onChangeText={setPeso} style={styles.input}/>

      <TouchableOpacity style={styles.btn} onPress={handleSave}>
        <Text style={styles.btnText}>SALVAR PET</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuBtn} onPress={() => navigation.getParent()?.navigate('HomeTabs', { screen: 'Pets' })}>
        <Text style={styles.menuText}>Ir para Menu Inicial</Text>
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
  menuText:{ color:'#4A55A2', fontWeight:'bold' },
});
