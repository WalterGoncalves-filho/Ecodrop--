/**
 * EcoDrop — Script de geração de logo multi-tamanho
 * Gera PNGs em múltiplas dimensões a partir da logo original
 * 
 * Uso: node scripts/generate-icons.js
 * Requisito: npm install sharp
 */

const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const SOURCE = path.resolve(__dirname, '../frontend/public/assets/Logo.png');
const OUTPUT_DIR = path.resolve(__dirname, '../frontend/public/assets/icons');
const MOBILE_OUTPUT = path.resolve(__dirname, '../mobile/assets');

// Tamanhos necessários para web + mobile
const SIZES = [
  // Favicons
  { size: 16, name: 'icon-16.png' },
  { size: 32, name: 'icon-32.png' },
  { size: 48, name: 'icon-48.png' },
  { size: 64, name: 'icon-64.png' },
  // PWA + Android
  { size: 72, name: 'icon-72.png' },
  { size: 96, name: 'icon-96.png' },
  { size: 128, name: 'icon-128.png' },
  { size: 144, name: 'icon-144.png' },
  { size: 192, name: 'icon-192.png' },
  { size: 256, name: 'icon-256.png' },
  { size: 384, name: 'icon-384.png' },
  { size: 512, name: 'icon-512.png' },
];

// Ícone adaptativo Android (precisa de padding)
const ADAPTIVE_SIZE = 1024;

async function generateIcons() {
  // Criar diretórios de saída
  if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  if (!fs.existsSync(MOBILE_OUTPUT)) fs.mkdirSync(MOBILE_OUTPUT, { recursive: true });

  console.log(`📦 Gerando ícones a partir de: ${SOURCE}\n`);

  const sourceImage = sharp(SOURCE);
  const metadata = await sourceImage.metadata();
  console.log(`📐 Imagem original: ${metadata.width}×${metadata.height}\n`);

  // Gerar cada tamanho
  for (const { size, name } of SIZES) {
    const webPath = path.join(OUTPUT_DIR, name);
    
    await sharp(SOURCE)
      .resize(size, size, {
        fit: 'contain',
        background: { r: 255, g: 255, b: 255, alpha: 0 }, // fundo transparente
      })
      .png({ quality: 100, compressionLevel: 9 })
      .toFile(webPath);

    console.log(`  ✅ ${name} (${size}×${size})`);
  }

  // Gerar ícone principal para o mobile (512×512)
  const mobileIcon = path.join(MOBILE_OUTPUT, 'icon.png');
  await sharp(SOURCE)
    .resize(512, 512, {
      fit: 'contain',
      background: { r: 255, g: 255, b: 255, alpha: 0 },
    })
    .png({ quality: 100 })
    .toFile(mobileIcon);
  console.log(`  ✅ mobile/assets/icon.png (512×512)`);

  // Gerar adaptive icon (1024×1024 com padding para Android)
  const adaptiveIcon = path.join(MOBILE_OUTPUT, 'adaptive-icon.png');
  const PADDING = Math.round(ADAPTIVE_SIZE * 0.2); // 20% padding
  const innerSize = ADAPTIVE_SIZE - (PADDING * 2);

  await sharp(SOURCE)
    .resize(innerSize, innerSize, {
      fit: 'contain',
      background: { r: 255, g: 255, b: 255, alpha: 0 },
    })
    .extend({
      top: PADDING,
      bottom: PADDING,
      left: PADDING,
      right: PADDING,
      background: { r: 255, g: 255, b: 255, alpha: 0 },
    })
    .png({ quality: 100 })
    .toFile(adaptiveIcon);
  console.log(`  ✅ mobile/assets/adaptive-icon.png (${ADAPTIVE_SIZE}×${ADAPTIVE_SIZE})`);

  // Gerar splash screen (fundo verde escuro com logo centralizada)
  const SPLASH_WIDTH = 1284;
  const SPLASH_HEIGHT = 2778;
  const LOGO_ON_SPLASH = 600;

  const logoResized = await sharp(SOURCE)
    .resize(LOGO_ON_SPLASH, LOGO_ON_SPLASH, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  const splashPath = path.join(MOBILE_OUTPUT, 'splash.png');
  await sharp({
    create: {
      width: SPLASH_WIDTH,
      height: SPLASH_HEIGHT,
      channels: 4,
      background: { r: 10, g: 46, b: 31, alpha: 255 }, // #0a2e1f (g1)
    }
  })
    .composite([{
      input: logoResized,
      gravity: 'centre',
    }])
    .png({ quality: 100 })
    .toFile(splashPath);
  console.log(`  ✅ mobile/assets/splash.png (${SPLASH_WIDTH}×${SPLASH_HEIGHT})`);

  // Copiar ícones para substituir os existentes no frontend
  const pwa192 = path.join(OUTPUT_DIR, 'icon-192.png');
  const pwa512 = path.join(OUTPUT_DIR, 'icon-512.png');
  
  fs.copyFileSync(pwa192, path.resolve(__dirname, '../frontend/public/assets/icon-192.png'));
  fs.copyFileSync(pwa512, path.resolve(__dirname, '../frontend/public/assets/icon-512.png'));
  console.log(`\n  📋 Copiados icon-192.png e icon-512.png para frontend/public/assets/`);

  console.log(`\n🎉 Geração concluída! ${SIZES.length + 3} ícones criados.`);
  console.log(`   📁 Web: ${OUTPUT_DIR}`);
  console.log(`   📁 Mobile: ${MOBILE_OUTPUT}`);
}

generateIcons().catch(err => {
  console.error('❌ Erro ao gerar ícones:', err);
  process.exit(1);
});
