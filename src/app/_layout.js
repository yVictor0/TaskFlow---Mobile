import { Link, Stack } from 'expo-router';
import { StatusBar } from "expo-status-bar";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider, useAuth } from "../context/AuthContext";

function Rotas() {
  const { logado, carregando } = useAuth();

  if (carregando) {
    return (
      <View style={styles.carregando}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <Stack
      screenOptions={{
        headerTintColor: '#1B5E9A',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Protected guard={logado}>
        <Stack.Screen
          name="index"
          options={{
            title: "Minhas Tarefas",
            headerRight: () => (
              <Link href="/perfil" style={styles.linkPerfil}>
                Perfil
              </Link>
            ),
          }}
        />

        <Stack.Screen name="tarefa/[id]" options={{ title: "Tarefa" }} />
        <Stack.Screen name="(Perfil)/perfil" options={{ title: "Perfil" }} />
      </Stack.Protected>

      {/* Rotas públicas (apenas quando logado === false) */}
      <Stack.Protected guard={!logado}>
        <Stack.Screen name="(Login)/login" options={{ headerShown: false }} />
        <Stack.Screen name="(Cadastrar)/cadastrar" options={{ title: "Criar Conta" }} />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <Rotas />
        <StatusBar style="dark" />
      </AuthProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  carregando: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  linkPerfil: {
    color: '#1B5E9A',
    fontSize: 16,
    fontWeight: 'bold',
  },
});