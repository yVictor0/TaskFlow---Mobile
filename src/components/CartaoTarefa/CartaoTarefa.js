import { Pressable, StyleSheet, Text, View } from "react-native";

export default function CartaoTarefa({ tarefa, onPress }) {
  const concluida = !!tarefa.concluida_em;
  const nomePrioridade = tarefa.prioridade_nome || tarefa.prioridade;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.cartao,
        pressed && styles.cartaoPressionado,
      ]}
    >
      <View
        style={[styles.faixa, { backgroundColor: tarefa.prioridade_cor }]}
      />
      <View style={styles.conteudo}>
        <Text
          style={[styles.texto, concluida && styles.textoConcluido]}
          numberOfLines={2}
        >
          {tarefa.texto}
        </Text>

        <Text style={styles.detalhe} numberOfLines={1}>
          {tarefa.projeto} · {tarefa.usuario}
        </Text>

        <View style={styles.rodape}>
          <Text style={[styles.prioridade, { color: tarefa.prioridade_cor }]}>
            ● {nomePrioridade}
          </Text>

          {concluida && <Text style={styles.selo}>Concluída</Text>}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cartao: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 14,
    marginBottom: 12,
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },

  cartaoPressionado: {
    backgroundColor: "#F1F5F9",
    borderColor: "#BFDBFE",
    opacity: 0.92,
  },

  faixa: {
    width: 6,
  },

  conteudo: {
    flex: 1,
    padding: 16,
    gap: 8,
  },

  texto: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0F172A",
    lineHeight: 22,
  },

  textoConcluido: {
    color: "#94A3B8",
    textDecorationLine: "line-through",
    fontWeight: "600",
  },

  detalhe: {
    fontSize: 13,
    color: "#64748B",
    lineHeight: 18,
  },

  rodape: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
  },

  prioridade: {
    fontSize: 13,
    fontWeight: "bold",
  },

  selo: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#15803D",
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    overflow: "hidden",
    textTransform: "uppercase",
    letterSpacing: 0.3,
  },
});