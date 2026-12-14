// src/components/Navbar/Navbar.js
import { Link, usePathname } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Navbar() {
  const caminhoAtual = usePathname();

  const abas = [
    { rotulo: "Tarefas", rota: "/pages/Tarefas" },
    { rotulo: "Sobre", rota: "/pages/Sobre" },
    { rotulo: "Perfil", rota: "/pages/Perfil" },
  ];

  // Compara em minúsculo para nunca falhar por causa de letra maiúscula/minúscula
  const exibirNavbar = abas.some(
    (aba) => aba.rota.toLowerCase() === caminhoAtual?.toLowerCase()
  );

  if (!exibirNavbar) {
    return null;
  }

  return (
    <SafeAreaView edges={["bottom"]} style={styles.navbar}>
      {abas.map((aba) => {
        const ativo = aba.rota.toLowerCase() === caminhoAtual?.toLowerCase();

        return (
          <Link key={aba.rota} href={aba.rota} replace asChild>
            <Pressable style={ativo ? styles.itemAtivo : styles.itemNav}>
              <Text style={ativo ? styles.textoAtivo : styles.textoNav}>
                {aba.rotulo}
              </Text>
            </Pressable>
          </Link>
        );
      })}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  navbar: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
    paddingTop: 10,
    paddingBottom: 10,
    elevation: 8,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  itemNav: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
  },
  itemAtivo: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#EFF6FF",
  },
  textoNav: {
    fontSize: 15,
    color: "#64748B",
    fontWeight: "600",
  },
  textoAtivo: {
    fontSize: 15,
    color: "#1B5E9A",
    fontWeight: "bold",
  },
});