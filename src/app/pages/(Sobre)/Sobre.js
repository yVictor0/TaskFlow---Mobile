import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Sobre() {
  return (
    <SafeAreaView style={styles.tela} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.conteudo}>
        {/* Cabeçalho da Página */}
        <View style={styles.cabecalho}>
          <View style={styles.badgeVersao}>
            <Text style={styles.textoVersao}>Versão 1.0.0</Text>
          </View>
          <Text style={styles.titulo}>Sobre o App</Text>
          <Text style={styles.subtitulo}>
            Organização e produtividade na palma da sua mão.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.tituloCard}>O que é?</Text>
          <Text style={styles.texto}>
            Aplicativo desenvolvido para gerenciar tarefas de forma simples,
            intuitiva e rápida, ajudando você a acompanhar prioridades e prazos
            no dia a dia.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.tituloCard}>Principais recursos</Text>

          <View style={styles.itemLista}>
            <Text style={styles.bolinha}>●</Text>
            <Text style={styles.textoLista}>
              Listagem e acompanhamento de tarefas em tempo real
            </Text>
          </View>

          <View style={styles.divisor} />

          <View style={styles.itemLista}>
            <Text style={styles.bolinha}>●</Text>
            <Text style={styles.textoLista}>
              Visualização rápida de prioridades, projetos e responsáveis
            </Text>
          </View>

          <View style={styles.divisor} />

          <View style={styles.itemLista}>
            <Text style={styles.bolinha}>●</Text>
            <Text style={styles.textoLista}>
              Acesso seguro com autenticação de usuário
            </Text>
          </View>
        </View>

        {/* Rodapé */}
      
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  conteudo: {
    padding: 20,
    gap: 16,
  },
  cabecalho: {
    marginBottom: 4,
    gap: 6,
  },
  badgeVersao: {
    alignSelf: "flex-start",
    backgroundColor: "#DBEAFE",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 4,
  },
  textoVersao: {
    color: "#1B5E9A",
    fontSize: 12,
    fontWeight: "bold",
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#0F172A",
  },
  subtitulo: {
    fontSize: 15,
    color: "#64748B",
    lineHeight: 22,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 14,
    padding: 18,
    gap: 12,
    // Sombra leve (Android e iOS)
    elevation: 2,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  tituloCard: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#1B5E9A",
  },
  texto: {
    fontSize: 15,
    color: "#334155",
    lineHeight: 23,
  },
  itemLista: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  bolinha: {
    color: "#1B5E9A",
    fontSize: 12,
    marginTop: 4,
  },
  textoLista: {
    flex: 1,
    fontSize: 15,
    color: "#334155",
    lineHeight: 22,
  },
  divisor: {
    height: 1,
    backgroundColor: "#F1F5F9",
  },
});