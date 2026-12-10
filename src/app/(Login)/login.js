import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router"; // 1. Importado o roteador
import { SafeAreaView } from "react-native-safe-area-context";
import api, { mensagensDeErro } from "../../interceptor/api";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const router = useRouter(); // 2. Inicializado o router

  const [senha, setSenha] = useState("");
  const [email, setEmail] = useState("");
  const [mostrar_senha, setMostrar_senha] = useState(false);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function entrar() {
    if (email.trim() === "" || senha === "") {
      setErro("Preencha o email e a senha");
      return;
    }

    setErro("");
    setCarregando(true);
    try {
      const resposta = await api.post("/auth/login", {
        email: email.trim(),
        senha,
      });
      const { token, usuario } = resposta.data;
      await login(usuario, token);
    } catch (e) {
      setErro(mensagensDeErro(e).join("\n"));
    } finally {
      setCarregando(false);
    }
  }

  return (
    <SafeAreaView style={styles.tela}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.conteudo}
      >
        <Text style={styles.titulo}>TaskFlow</Text>
        <Text style={styles.Subtitulo}>ENTRE AQUI!</Text>

        {erro !== "" && <Text style={styles.textoErro}>{erro}</Text>}

        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={(texto) => {
            setEmail(texto.toLowerCase());
            if (erro) setErro("");
          }}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
        />

        <View style={styles.containerSenha}>
          <TextInput
            style={styles.inputSenha}
            placeholder="Senha"
            value={senha}
            onChangeText={(texto) => {
              setSenha(texto);
              if (erro) setErro("");
            }}
            secureTextEntry={!mostrar_senha}
            autoCapitalize="none"
            autoCorrect={false}
            textContentType="oneTimeCode"
            importantForAutofill="no"
          />

          <Pressable
            onPress={() => setMostrar_senha(!mostrar_senha)}
            accessibilityRole="button"
            hitSlop={10}
            style={styles.botaoOlho}
          >
            <Text style={styles.textoOlho}>
              {mostrar_senha ? "Ocultar" : "Mostrar"}
            </Text>
          </Pressable>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => console.log("esquecer senhas")}
          hitSlop={10}
          style={styles.botaoEsqueci}
        >
          {({ pressed }) => (
            <Text
              style={[
                styles.textoEsqueci,
                pressed && styles.textoEsqueciPressionado,
              ]}
            >
              Esqueci minha senha
            </Text>
          )}
        </Pressable>

        <Pressable
          accessibilityRole="button"
          onPress={entrar}
          disabled={carregando}
          style={({ pressed }) => [
            styles.botao,
            pressed && styles.botaopressionado,
          ]}
        >
          {carregando ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.textobotao}>ENTRAR</Text>
          )}
        </Pressable>

        {/* 3. Navegação pelo Expo Router para a rota /cadastrar */}
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push("/cadastrar")}
          hitSlop={10}
          style={styles.botaoCriarConta}
        >
          {({ pressed }) => (
            <Text
              style={[
                styles.textoCriarConta,
                pressed && styles.textoCriarContaPressionado,
              ]}
            >
              Criar Conta
            </Text>
          )}
        </Pressable>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  conteudo: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 8,
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1a1a1a",
  },
  Subtitulo: {
    fontSize: 16,
    color: "#666666",
    marginBottom: 16,
  },
  textoErro: {
    color: "#d93025",
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 12,
    textAlign: "center",
  },
  input: {
    width: "85%",
    height: 48,
    borderWidth: 1,
    borderColor: "#cccccc",
    borderRadius: 8,
    paddingHorizontal: 14,
    marginBottom: 12,
    fontSize: 16,
    backgroundColor: "#f9f9f9",
  },
  containerSenha: {
    width: "85%",
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#cccccc",
    borderRadius: 8,
    paddingHorizontal: 14,
    marginBottom: 8,
    backgroundColor: "#f9f9f9",
  },
  inputSenha: {
    flex: 1,
    minWidth: 0,
    height: "100%",
    fontSize: 16,
    paddingRight: 8,
  },
  botaoOlho: {
    flexShrink: 0,
    zIndex: 1,
    paddingLeft: 8,
    paddingVertical: 8,
  },
  textoOlho: {
    color: "#007AFF",
    fontSize: 14,
    fontWeight: "600",
  },
  botaoEsqueci: {
    alignSelf: "flex-end",
    marginRight: "7.5%",
    marginBottom: 20,
    paddingVertical: 4,
  },
  textoEsqueci: {
    color: "#007AFF",
    fontSize: 14,
  },
  textoEsqueciPressionado: {
    textDecorationLine: "underline",
    opacity: 0.7,
  },
  botao: {
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    borderRadius: 50,
    marginTop: 8,
    width: "85%",
    alignItems: "center",
  },
  botaopressionado: {
    backgroundColor: "#005bb5",
  },
  textobotao: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
  botaoCriarConta: {
    alignSelf: "center",
    marginTop: 16,
    marginBottom: 24,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  textoCriarConta: {
    color: "#007AFF",
    fontSize: 14,
  },
  textoCriarContaPressionado: {
    textDecorationLine: "underline",
    opacity: 0.7,
  },
});