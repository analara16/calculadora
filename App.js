import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function App() {
  const[idade, setIdade]= useState(18)
  const [resultado, setResultado]=useState("")
  function calcularIdade(){
    if (idade>=18){
      setResultado("maior de idade")
    } else{
      setResultado("menor de idade")
    }
  }
  return (
    <View style={styles.card}>
      <TextInput
     style={styles.campo}
     keyboardType='numeric'
     value={idade}
     onChangeText={(e) => setIdade(e)}
     />
     <Text style={styles.titulo}>resultado: {resultado}</Text>
    <TouchableOpacity
    style={styles.btn} onPress={() => calcularIdade()} >
      Calcular
    </TouchableOpacity>
    <StatusBar style='auto'/>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#3514a0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  campo: {
    backgroundColor: '#fff',
    width: 200,
    marginBottom: 10,
    padding: 5,
  },
  titulo: {
    color: '#fff',
    marginBottom: 10,
  },
  btn: {
    backgroundColor: '#fff',
    padding: 10,
  }
});