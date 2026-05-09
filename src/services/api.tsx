import axios from 'axios';

const api = axios.create({
  baseURL: 'http://146.235.38.123:8080/', 
  headers: {
    'Content-Type': 'application/json',
  },
});

export const login = async (identifier: any, senha: any) => {
  try{
    const response = await api.post('/auth/login', { identifier: identifier, senha: senha });
    if(response.data.token){
      localStorage.setItem('@Sergipanidade:token', response.data.token);
    }
    return response.data;
  } catch (error) {
    console.error('Erro ao logar:', error);
    throw error;
  }
}

export default api;