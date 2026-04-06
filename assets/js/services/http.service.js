/**
 * HTTP Service
 * Serviço base para todas as requisições HTTP
 * Inclui: retry automático, timeout, interceptors e tratamento de erros
 * 
 * @version 1.0.0
 * @author MedGuide Development Team
 */

// Configuração Padrão da API (Fallback — usado apenas se api.config.js não for carregado)
if (typeof API_CONFIG === 'undefined') {
    window.API_CONFIG = {
        BASE_URL: (window.ENV && window.ENV.API_URL) || 'https://0cdg48wnc7.execute-api.us-east-1.amazonaws.com/dev',
        TIMEOUT: 15000,
        DEFAULT_HEADERS: {
            'Content-Type': 'application/json',
            'X-API-Key': (window.ENV && window.ENV.API_KEY) || ''
        },
        RETRY: {
            MAX_ATTEMPTS: 2,
            DELAY: 1000
        },
        ERROR_MESSAGES: {
            GENERIC: 'Ocorreu um erro inesperado',
            NETWORK: 'Erro de conexão. Verifique sua internet.',
            TIMEOUT: 'O servidor demorou muito para responder.',
            UNAUTHORIZED: 'Sessão expirada. Faça login novamente.',
            NOT_FOUND: 'Recurso não encontrado.',
            VALIDATION: 'Dados inválidos.',
            SERVER: 'Erro interno do servidor.'
        },
        PAGES: {
            LOGIN: '../pages/acesso.html',
            DASHBOARD: 'dashboard.html'
        }
    };
}

class HttpService {
    constructor() {
        this.baseURL = API_CONFIG.BASE_URL;
        this.timeout = API_CONFIG.TIMEOUT;
        this.defaultHeaders = { ...API_CONFIG.DEFAULT_HEADERS };
    }

    /**
     * Lê o token do cookie
     */
    _getTokenFromCookie() {
        const match = document.cookie.match(/(?:^|;\s*)auth_token=([^;]+)/);
        return match ? decodeURIComponent(match[1]) : null;
    }

    /**
     * Adiciona token de autenticação aos headers
     */
    _getAuthHeaders() {
        const token = localStorage.getItem('auth_token') || this._getTokenFromCookie();
        return token ? { 'Authorization': `Bearer ${token}` } : {};
    }

    /**
     * Retorna X-API-Key header se disponível via window.ENV
     */
    _getApiKeyHeader() {
        const apiKey = (window.ENV && window.ENV.API_KEY) || '';
        return apiKey ? { 'X-API-Key': apiKey } : {};
    }

    /**
     * Mescla headers padrão com headers customizados
     */
    _buildHeaders(customHeaders = {}) {
        return {
            ...this.defaultHeaders,
            ...this._getApiKeyHeader(),
            ...this._getAuthHeaders(),
            ...customHeaders
        };
    }

    /**
     * Cria AbortController para timeout
     */
    _createTimeoutSignal(timeout = this.timeout) {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), timeout);
        return { signal: controller.signal, timeoutId };
    }

    /**
     * Trata erros HTTP de forma padronizada
     */
    async _handleResponse(response) {
        // Limpar timeout se a resposta chegou
        if (response.timeoutId) {
            clearTimeout(response.timeoutId);
        }

        const contentType = response.headers.get('content-type');
        const isJson = contentType && contentType.includes('application/json');
        
        let data;
        try {
            data = isJson ? await response.json() : await response.text();
        } catch (e) {
            data = null;
        }

        if (!response.ok) {
            const error = new Error(data?.message || API_CONFIG.ERROR_MESSAGES.GENERIC);
            error.status = response.status;
            error.data = data;
            
            // Mapear códigos de status para mensagens específicas
            switch (response.status) {
                case 401:
                    error.message = API_CONFIG.ERROR_MESSAGES.UNAUTHORIZED;
                    break;
                case 404:
                    error.message = API_CONFIG.ERROR_MESSAGES.NOT_FOUND;
                    break;
                case 422:
                case 400:
                    error.message = data?.message || API_CONFIG.ERROR_MESSAGES.VALIDATION;
                    break;
                case 500:
                case 502:
                case 503:
                    error.message = API_CONFIG.ERROR_MESSAGES.SERVER;
                    break;
            }
            
            throw error;
        }

        return data;
    }

    /**
     * Implementa retry automático
     */
    async _fetchWithRetry(url, options, attempt = 1) {
        try {
            const response = await fetch(url, options);
            return await this._handleResponse(response);
        } catch (error) {
            // Não fazer retry em erros de validação ou autenticação
            if (error.status === 400 || error.status === 401 || error.status === 422) {
                throw error;
            }

            // Verificar se deve fazer retry
            if (attempt < API_CONFIG.RETRY.MAX_ATTEMPTS) {
                await new Promise(resolve => setTimeout(resolve, API_CONFIG.RETRY.DELAY));
                return this._fetchWithRetry(url, options, attempt + 1);
            }

            // Se foi erro de timeout
            if (error.name === 'AbortError') {
                error.message = API_CONFIG.ERROR_MESSAGES.TIMEOUT;
            } else if (error.message === 'Failed to fetch') {
                error.message = API_CONFIG.ERROR_MESSAGES.NETWORK;
            }

            throw error;
        }
    }

    /**
     * Método genérico de requisição
     */
     async request(endpoint, options = {}) {
        const base = this.baseURL.replace(/\/$/, '');
        const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
        const url = `${base}${path}`;
        const { signal, timeoutId } = this._createTimeoutSignal(options.timeout);

        const fetchOptions = {
            ...options,
            headers: this._buildHeaders(options.headers),
            credentials: 'same-origin', 
            signal
        };

        try {
            const data = await this._fetchWithRetry(url, fetchOptions);
            return { success: true, data };
        } catch (error) {
            return { success: false, error: error.message, details: error.data };
        } finally {
            clearTimeout(timeoutId);
        }
    }

    /**
     * GET request
     */
    async get(endpoint, params = {}, options = {}) {
        const queryString = new URLSearchParams(params).toString();
        const url = queryString ? `${endpoint}?${queryString}` : endpoint;
        
        return this.request(url, {
            ...options,
            method: 'GET'
        });
    }

    /**
     * POST request
     */
    async post(endpoint, data = {}, options = {}) {
        return this.request(endpoint, {
            ...options,
            method: 'POST',
            body: JSON.stringify(data)
        });
    }

    /**
     * PUT request
     */
    async put(endpoint, data = {}, options = {}) {
        return this.request(endpoint, {
            ...options,
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }

    /**
     * PATCH request
     */
    async patch(endpoint, data = {}, options = {}) {
        return this.request(endpoint, {
            ...options,
            method: 'PATCH',
            body: JSON.stringify(data)
        });
    }

    /**
     * DELETE request
     */
    async delete(endpoint, options = {}) {
        return this.request(endpoint, {
            ...options,
            method: 'DELETE'
        });
    }
}

// Exportar instância única (Singleton)
const httpService = new HttpService();

window.HTTPService = httpService;
window.httpService = httpService;