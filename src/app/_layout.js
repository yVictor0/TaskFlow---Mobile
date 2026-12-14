// src/app/_layout.js
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider, useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar/Navbar";

function Rotas() {
  const { logado, carregando } = useAuth();

  if (carregando) {
    return (
      <View style={styles.carregando}>
        <ActivityIndicator size="large" color="#1B5E9A" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <Stack
        screenOptions={{
          headerTintColor: "#000000",
          headerTitleStyle: { fontWeight: "bold" },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />

        <Stack.Protected guard={logado}>
          <Stack.Screen
            name="pages/(Tarefa)/Tarefas"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="pages/(Tarefa)/[id]"
            options={({ route }) => ({
              title: route.params?.texto || "Detalhes da Tarefa",
            })}
          />
          <Stack.Screen
            name="pages/(Perfil)/Perfil"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="pages/(Sobre)/Sobre"
            options={{ headerShown: false }}
          />
        </Stack.Protected>

        <Stack.Protected guard={!logado}>
          <Stack.Screen
            name="pages/(Login)/Login"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="pages/(Cadastrar)/Cadastrar"
            options={{ headerShown: false }}
          />
        </Stack.Protected>
      </Stack>

      {logado && <Navbar />}
    </View>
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
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
  },
});