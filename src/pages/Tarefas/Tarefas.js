import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import api, { mensagensDeErro } from "../../interceptor/api";
import { useAuth } from "../../context/AuthContext";

// Tela provisória: a lista de verdade chega nas próximas aulas
export default function Tarefas() {
  const { usuario, logout } = useAuth();
  const [total, setTotal] = useState(null);
  const [erro, setErro] = useState('');

  // Uma chamada protegida, só para provar que o token vai junto
  useEffect(() => {
    async function contarTarefas() {
      try {
        const resposta = await api.get('/tarefas');
        setTotal(resposta.data.length);
      } catch (e) {
        setErro(mensagensDeErro(e).join('\n'));
      }
    }

    contarTarefas();
  }, []); // <-- Faltava fechar o useEffect aqui

  return (
    <SafeAreaView style={styles.tela}>
      <View style={styles.conteudo}>
        <Text style={styles.titulo}>Minhas tarefas</Text>
        <Text style={styles.texto}>Olá, {usuario?.nome}!</Text>

        {total !== null && (
          <Text style={styles.texto}>
            Você tem {total} tarefa(s) na API.
          </Text>
        )}

        {erro !== '' && <Text style={styles.erro}>{erro}</Text>}

        <Pressable
          onPress={logout}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.botao,
            pressed && styles.botaoPressionado,
          ]}
        >
          <Text style={styles.textoBotao}>Sair</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#fff',
  },
  conteudo: {
    flex: 1,
    padding: 20,
    gap: 12,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  texto: {
    fontSize: 16,
  },
  erro: {
    color: '#d32f2f',
    fontSize: 14,
  },
  botao: {
    marginTop: 12,
    backgroundColor: '#d32f2f',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  botaoPressionado: {
    opacity: 0.8,
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});