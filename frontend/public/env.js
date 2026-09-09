// Configuração de ambiente para deploy Vercel (estático)
// Em desenvolvimento local, o Express server.js injeta via rota /env.js
// Na Vercel, este arquivo estático é servido diretamente
window.CONFIG = {
  API_URL: "https://ecodrop-api-659491706929.southamerica-east1.run.app"
};
