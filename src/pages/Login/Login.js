import { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Login() {
  const [senha, setSenha] = useState("");
  const [email, setEmail] = useState("");
  const [mostrar_senha, setMostrar_senha] = useState(false);
  const [erro, setErro] = useState("");

  function entrar() {
    if (email.trim() === "" || senha === "") {
      setErro("Preencha o email e a senha");
      return;
    }

    setErro("");
    console.log("entrando com ", email);
  }

  return (
    <SafeAreaView style={styles.tela}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.conteudo}
      >
        <Image
          source={{
            uri: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQyDMOYMDVCRa_0CtbTjiXIq9SAMcWAHyPNL-A7jV81dSlkovr9pnO57wuLHHa_BJXzGuOt1kO_LRy-zHQ",
          }}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.titulo}>TaskFlow</Text>
        <Text style={styles.Subtitulo}>Entre</Text>

        {/* Mensagem de erro */}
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

        {/* Corrigido: estilo botaoEsqueci + função recebendo { pressed } */}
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

        {/* Conectado à função entrar */}
        <Pressable
          accessibilityRole="button"
          onPress={entrar}
          style={({ pressed }) => [
            styles.botao,
            pressed && styles.botaopressionado,
          ]}
        >
          <Text style={styles.textobotao}>ENTRAR</Text>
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
});