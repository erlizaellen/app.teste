import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';
import { useState } from 'react';

export default function App() {
  // estado para armazenar o texto
  const [mensagem, setMensagem] = useState("teste aplicativo");
 

  return (
    <View style={styles.container}>
      <Text>{mensagem}</Text>
      
      {/* Botão que altera o texto */}
      <Button 
        title="Clique aqui" 
        onPress={() => setMensagem("Você clicou no botão! 🎉")} 
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10, // espaço entre os itens (React Native 0.71+)
  },
});
