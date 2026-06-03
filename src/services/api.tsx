import axios from 'axios';
import Estabelecimento from '../domain/Estabelecimentos.tsx';


const api = axios.create({
  baseURL: 'http://146.235.38.123:8080/', 
  headers: {
    'Content-Type': 'application/json',
  },
});

export const login = async (identifier: any, senha: any) => {
  try{
    const response = await api.post('/auth/login', { identifier: identifier, senha: senha });
    return response.data;
  } catch (error) {
    console.error('Erro ao logar:', error);
    throw error;
  }
}

export const getLocais = async (): Promise<Estabelecimento[]> => {
  const token = localStorage.getItem("@Sergipanidade:token");
  try {
    const response = await api.get('/locais', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Erro ao buscar locais:', error);
    throw error;
  }
}

export default api;