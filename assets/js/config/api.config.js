/**
 * API Configuration
 * Configuração centralizada para endpoints e configurações da API
 *
 * @version 1.2.0 - Endpoints AUTH atualizados para fluxo de dois passos
 * @author MedGuide Development Team
 */

const API_CONFIG = {
  // URL base da API
  BASE_URL:
    (window.ENV && window.ENV.API_URL) ||
    "https://0cdg48wnc7.execute-api.us-east-1.amazonaws.com/dev/",

 
  ENDPOINTS: {
    AUTH: {
      LOGIN_VERIFY: "/auth/login/verify",
      LOGIN_AUTHENTICATE: "/auth/login/authenticate",
      LOGOUT: "/auth/logout",
      REFRESH: "/auth/refresh",
    },
    USER: {
      CREATE: "/user",
      LIST: "/user",
      UPDATE: (id) => `/user/${id}`,
      DELETE: (id) => `/user/${id}`,
      PROFILE: "/user/profile",
    },
  },

  PAGES: {
    DASHBOARD: "/sis/dashboard.html", // ✅ CORRIGIDO
    LOGIN: "/pages/acesso.html",
    HOME: "/index.html",
  },

  // Timeout padrão para requisições (em milissegundos)
  TIMEOUT: 30000,

  // Headers padrão
  DEFAULT_HEADERS: {
    "Content-Type": "application/json",
    Accept: "application/json",
    "X-API-Key": (window.ENV && window.ENV.API_KEY) || "",
  },

  // Configurações de retry
  RETRY: {
    MAX_ATTEMPTS: 3,
    DELAY: 1000, // 1 segundo
  },

  // Mensagens de erro padrão
  ERROR_MESSAGES: {
    NETWORK: "Erro de conexão. Verifique sua internet e tente novamente.",
    TIMEOUT: "A requisição demorou muito. Tente novamente.",
    SERVER: "Erro no servidor. Tente novamente mais tarde.",
    UNAUTHORIZED: "Sessão expirada. Faça login novamente.",
    VALIDATION: "Dados inválidos. Verifique os campos e tente novamente.",
    NOT_FOUND: "Recurso não encontrado.",
    GENERIC: "Ocorreu um erro inesperado. Tente novamente.",
    CORS: "Erro de CORS. Verifique a configuração do servidor.",
  },
};

// Congelar objeto para evitar modificações acidentais
Object.freeze(API_CONFIG);
Object.freeze(API_CONFIG.ENDPOINTS);
Object.freeze(API_CONFIG.PAGES);
Object.freeze(API_CONFIG.ERROR_MESSAGES);
