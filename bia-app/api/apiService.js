import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// ATENÇÃO: SUBSTITUA PELA URL REAL DO SEU SERVIÇO NO RENDER
const BASE_URL = 'https://bia-backend.onrender.com'; 

// 1. Criar Instância Axios e Definir BASE_URL
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 2. Interceptor JWT (Adiciona o Token automaticamente)
api.interceptors.request.use(
  async (config) => {
    // Tenta obter o token salvo após o login
    const token = await AsyncStorage.getItem('userToken');
    
    // Se o token existir, ele é anexado ao cabeçalho Authorization
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// --- 3. Funções de Autenticação (Auth) e Gestão de Sessão ---

/**
 * Realiza o login (Requer application/x-www-form-urlencoded para FastAPI OAuth2).
 */
export const login = async (email, password) => {
  try {
    // Codifica os dados para o formato x-www-form-urlencoded
    const response = await axios.post(`${BASE_URL}/auth/login`, 
      `username=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`,
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      }
    );
    const { access_token, user_id } = response.data;
    // Salva o token para uso futuro nas requisições
    await AsyncStorage.setItem('userToken', access_token);
    await AsyncStorage.setItem('userId', user_id);
    return { success: true, userId: user_id };
  } catch (error) {
    return { 
      success: false, 
      error: error.response?.data?.detail || 'Erro de conexão/servidor. Verifique as credenciais.' 
    };
  }
};

/**
 * Realiza o cadastro de um novo usuário.
 */
export const signup = async (email, password) => {
  try {
    // Esta rota usa Content-Type: application/json
    const response = await api.post('/auth/signup', { email, password });
    const { access_token, user_id } = response.data;
    await AsyncStorage.setItem('userToken', access_token);
    await AsyncStorage.setItem('userId', user_id);
    return { success: true, userId: user_id };
  } catch (error) {
    return { 
      success: false, 
      error: error.response?.data?.detail || 'Erro ao cadastrar. Usuário pode já existir.' 
    };
  }
};

/**
 * Funções de logout
 */
export const logout = async () => {
    await AsyncStorage.removeItem('userToken');
    await AsyncStorage.removeItem('userId');
};

// --- 4. Funções de Envio (Ingestão de Dados) ---

/**
 * Envio de registro manual de Glicemia (Aciona Orquestrador)
 */
export const registerGlucose = (value, unit = 'mg/dL') => {
  // A instância 'api' é usada aqui, injetando o JWT automaticamente
  return api.post('/manual/glucose', {
    value,
    unit,
    timestamp: new Date().toISOString(),
  });
};

/**
 * Envio de registro manual de Pressão Arterial (Aciona Orquestrador)
 */
export const registerBloodPressure = (systolic, diastolic, unit = 'mmHg') => {
  return api.post('/manual/blood_pressure', {
    systolic,
    diastolic,
    unit,
    timestamp: new Date().toISOString(),
  });
};

/**
 * Registro de Sessões de Terapia (Frequências, etc.) - Aciona Orquestrador
 */
export const registerTherapy = (therapy_type, duration_min, parameters = {}, notes = null) => {
  return api.post('/therapy/register', {
    therapy_type,
    duration_min,
    parameters,
    notes,
    timestamp: new Date().toISOString(),
  });
};

// --- Funções de Leitura (Exemplo) ---

/**
 * Busca a lista de Insights gerados pelo Orchestrator/ML Engine
 * Esta rota requer autenticação, resolvida pelo Interceptor JWT.
 */
export const fetchInsights = () => {
    return api.get('/insights/list');
};

// Exporta a instância do Axios para uso em outras partes, se necessário
export default api;