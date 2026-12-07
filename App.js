import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  const vc = 'vitor' 

  return (
    <View style={styles.container}>
      <Text>app no navegador</Text>
      <Text style={styles.titulo}>vc da o cu, {vc}</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    
  },
  titulo:{
    color: 'red',
  }

});
