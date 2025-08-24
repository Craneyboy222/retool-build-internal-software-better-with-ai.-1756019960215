/* Configuration */

export const config = {
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    user: process.env.DB_USER || 'admin',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_NAME || 'enterprise_app'
  },
  auth: {
    tokenExpiry: '1h',
    refreshTokenExpiry: '7d'
  },
  ai: {
    apiKey: process.env.OPENAI_API_KEY || 'your-openai-api-key'
  }
};