import { createContext, useContext, useEffect, useState } from 'react';
import * as SecureStore from 'expo-secure-store';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  // Ao abrir o app: procura um login guardado no celular
  useEffect(() => {
    async function carregarLogin() {
      try {
        const tokenSalvo = await SecureStore.getItemAsync('token');
        const usuarioSalvo = await SecureStore.getItemAsync('usuario');

        setToken(tokenSalvo);
        setUsuario(usuarioSalvo ? JSON.parse(usuarioSalvo) : null);
      } catch (error) {
        console.error('Erro ao carregar login:', error);
      } finally {
        setCarregando(false);
      }
    }

    carregarLogin();
  }, []); // <-- Faltava fechar o useEffect aqui

  async function login(dadosUsuario, novoToken) {
    try {
      await SecureStore.setItemAsync('token', String(novoToken));
      await SecureStore.setItemAsync('usuario', JSON.stringify(dadosUsuario));

      setUsuario(dadosUsuario);
      setToken(novoToken);
    } catch (error) {
      console.error('Erro ao fazer login:', error);
    }
  }

  async function logout() {
    try {
      await SecureStore.deleteItemAsync('token');
      await SecureStore.deleteItemAsync('usuario');

      setUsuario(null);
      setToken(null);
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  } // <-- Faltava fechar o logout antes do return

  const logado = !!token;

  return (
    <AuthContext.Provider
      value={{ token, usuario, logado, carregando, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const contexto = useContext(AuthContext);

  if (!contexto) {
    throw new Error('useAuth deve ser usado dentro do AuthProvider');
  }

  return contexto;
}