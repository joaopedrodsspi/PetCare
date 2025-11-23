import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function RegisterScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmar, setConfirmar] = useState('');

  const handleRegister = () => {
    if (!nome || !email || !senha || senha !== confirmar) {
      Alert.alert('Erro', 'Verifique os campos e tente novamente.');
      return;
    }
    Alert.alert('Sucesso', 'Conta criada com sucesso!');
    navigation.navigate('Login');
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color="#4A55A2" />
      </TouchableOpacity>

      <Text style={styles.title}>Crie sua Conta</Text>

      <TextInput placeholder="Nome Completo" value={nome} onChangeText={setNome} style={styles.input} />
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} />
      <TextInput placeholder="Criar Senha" secureTextEntry value={senha} onChangeText={setSenha} style={styles.input} />
      <TextInput placeholder="Confirmar Senha" secureTextEntry value={confirmar} onChangeText={setConfirmar} style={styles.input} />

      <TouchableOpacity style={styles.btn} onPress={handleRegister}>
        <Text style={styles.btnText}>CADASTRAR</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5', padding: 20 },
  backBtn: { marginTop: 40 },
  title: { fontSize: 24, color: '#4A55A2', fontWeight: 'bold', marginBottom: 20, marginTop: 10 },
  input: { backgroundColor: '#fff', borderRadius: 10, padding: 12, marginBottom: 10, borderWidth: 1, borderColor: '#ddd' },
  btn: { backgroundColor: '#FF8C42', padding: 14, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  btnText: { color: '#fff', fontWeight: 'bold' },
});
