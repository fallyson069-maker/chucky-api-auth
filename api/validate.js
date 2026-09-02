// Armazena a vinculação de HWID e a data da PRIMEIRA ativação
const activatedKeys = {};

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Método não permitido' });
  }

  const { key, hwid } = req.body || {};

  // 1. Validação básica de entrada
  if (!key) {
    return res.status(400).json({ success: false, message: 'Chave não informada!' });
  }

  if (!hwid) {
    return res.status(400).json({ success: false, message: 'Identificador do dispositivo (HWID) não enviado!' });
  }

  // BANCO DE DADOS DE CHAVES
  const keysDatabase = {
    // CHAVES VITALÍCIAS
    "CHUCKY-CLIENTE-1": "30d",
    "CHUCKY-CLIENTE-2": "30d",
    "GENERAL-XITER-PERM": "perm",

    // CHAVES DE 1 DIA
    "CHUCKY-CHEAT-1DIA-K9X4M2P8": "1d",
    "CHUCKY-CHEAT-1DIA-R7B2L5N0": "1d",
    "CHUCKY-CHEAT-1DIA-J4V8Q1W9": "1d",
    "CHUCKY-CHEAT-1DIA-T6Z3X7Y2": "1d",
    "CHUCKY-CHEAT-1DIA-H1M5P9D4": "1d",
    "CHUCKY-CHEAT-1DIA-C8N2K6F3": "1d",
    "CHUCKY-CHEAT-1DIA-G5R9B1W7": "1d",
    "CHUCKY-CHEAT-1DIA-L2X7Z4P0": "1d",
    "CHUCKY-CHEAT-1DIA-F9K3V8T1": "1d",
    "CHUCKY-CHEAT-1DIA-W6Q1M5J2": "1d",
    "CHUCKY-CHEAT-1DIA-B4N8D2X9": "1d",
    "CHUCKY-CHEAT-1DIA-P7L3Z6R5": "1d",
    "CHUCKY-CHEAT-1DIA-V1H5T9M4": "1d",
    "CHUCKY-CHEAT-1DIA-D8J2K7Q0": "1d",
    "CHUCKY-CHEAT-1DIA-X3W9F1B8": "1d",
    "CHUCKY-CHEAT-1DIA-N5R7P2L6": "1d",
    "CHUCKY-CHEAT-1DIA-Z9T4M8C1": "1d",
    "CHUCKY-CHEAT-1DIA-K2Q6J5V3": "1d",
    "CHUCKY-CHEAT-1DIA-M8F1X4W7": "1d",
    "CHUCKY-CHEAT-1DIA-R3D9B6P2": "1d",

    // CHAVES DE 7 DIAS
    "CHUCKY-CHEAT-7DIAS-9K2M7P4X": "7d",
    "CHUCKY-CHEAT-7DIAS-L8N3V1R6": "7d",
    "CHUCKY-CHEAT-7DIAS-5T9Q2W8J": "7d",
    "CHUCKY-CHEAT-7DIAS-H7B4F9K1": "7d",
    "CHUCKY-CHEAT-7DIAS-P3X8M2L0": "7d",
    "CHUCKY-CHEAT-7DIAS-R6V1N4T9": "7d",
    "CHUCKY-CHEAT-7DIAS-Z5J9W3Q8": "7d",
    "CHUCKY-CHEAT-7DIAS-2M8K4P7X": "7d",
    "CHUCKY-CHEAT-7DIAS-F9L3V8R1": "7d",
    "CHUCKY-CHEAT-7DIAS-W7T2Q9J4": "7d",
    "CHUCKY-CHEAT-7DIAS-8B4H9K3P": "7d",
    "CHUCKY-CHEAT-7DIAS-X3P7M1L9": "7d",
    "CHUCKY-CHEAT-7DIAS-1V6R9T4N": "7d",
    "CHUCKY-CHEAT-7DIAS-9J5W2Q8Z": "7d",
    "CHUCKY-CHEAT-7DIAS-4K8M3P7X": "7d",
    "CHUCKY-CHEAT-7DIAS-3L9V1R8F": "7d",
    "CHUCKY-CHEAT-7DIAS-2Q7W9J4T": "7d",
    "CHUCKY-CHEAT-7DIAS-9H4B8K3P": "7d",
    "CHUCKY-CHEAT-7DIAS-7M3X1L9P": "7d",
    "CHUCKY-CHEAT-7DIAS-6R1V4T9N": "7d",
    "CHUCKY-CHEAT-7DIAS-5W9J3Q8Z": "7d",
    "CHUCKY-CHEAT-7DIAS-8M2K7P4X": "7d",
    "CHUCKY-CHEAT-7DIAS-1V9L3R8F": "7d",
    "CHUCKY-CHEAT-7DIAS-7Q2W8J4T": "7d",
    "CHUCKY-CHEAT-7DIAS-4B9H3K8P": "7d",
    "CHUCKY-CHEAT-7DIAS-3X8M1L9P": "7d",
    "CHUCKY-CHEAT-7DIAS-9R6V4T1N": "7d",
    "CHUCKY-CHEAT-7DIAS-2W5J8Q3Z": "7d",
    "CHUCKY-CHEAT-7DIAS-8K4M7P2X": "7d",
    "CHUCKY-CHEAT-7DIAS-1L9V8R3F": "7d",

    // CHAVES DE 30 DIAS
    "CHUCKY-CHEAT-30DIA-8K29PX4M": "30d",
    "CHUCKY-CHEAT-30DIA-V7N1W9LQ": "30d",
    "CHUCKY-CHEAT-30DIA-R4B82M6Z": "30d",
    "CHUCKY-CHEAT-30DIA-3X9PK7WT": "30d",
    "CHUCKY-CHEAT-30DIA-M2L5V8RQ": "30d",
    "CHUCKY-CHEAT-30DIA-9T4W1Z8P": "30d",
    "CHUCKY-CHEAT-30DIA-K7Q2N8X5": "30d",
    "CHUCKY-CHEAT-30DIA-X3P8W2LV": "30d",
    "CHUCKY-CHEAT-30DIA-4M9R7K1Q": "30d",
    "CHUCKY-CHEAT-30DIA-W8N5V2TZ": "30d",
    "CHUCKY-CHEAT-30DIA-L2Q8P4MX": "30d",
    "CHUCKY-CHEAT-30DIA-7Z1W9T3K": "30d",
    "CHUCKY-CHEAT-30DIA-P8V5M2RX": "30d",
    "CHUCKY-CHEAT-30DIA-2K9T7W1L": "30d",
    "CHUCKY-CHEAT-30DIA-Q4X8R3MZ": "30d",
    "CHUCKY-CHEAT-30DIA-5N2V8P9W": "30d",
    "CHUCKY-CHEAT-30DIA-T1Z9K4X7": "30d",
    "CHUCKY-CHEAT-30DIA-8M5R2L9Q": "30d",
    "CHUCKY-CHEAT-30DIA-W3P7V1TZ": "30d",
    "CHUCKY-CHEAT-30DIA-6K8Q4N2X": "30d",
    "CHUCKY-CHEAT-30DIA-Z9T1M5W8": "30d",
    "CHUCKY-CHEAT-30DIA-R2X7P3KV": "30d",
    "CHUCKY-CHEAT-30DIA-4V9L8N1Q": "30d",
    "CHUCKY-CHEAT-30DIA-M7W2K5P8": "30d",
    "CHUCKY-CHEAT-30DIA-1Q8T4Z9X": "30d",
    "CHUCKY-CHEAT-30DIA-9N3P7V2M": "30d",
    "CHUCKY-CHEAT-30DIA-K8R2W5LQ": "30d",
    "CHUCKY-CHEAT-30DIA-3Z7X1M9T": "30d",
    "CHUCKY-CHEAT-30DIA-V5P8N2K4": "30d",
    "CHUCKY-CHEAT-30DIA-L1W9Q7R3": "30d"
  };

  const keyFormatada = key.trim().toUpperCase();

  // 2. Verifica se a chave existe na lista
  if (!keysDatabase[keyFormatada]) {
    return res.status(200).json({ success: false, message: 'Chave inválida ou inexistente!' });
  }

  const duracao = keysDatabase[keyFormatada];
  const agora = Date.now();

  // 3. PRIMEIRA AUTENTICAÇÃO (Inicia a contagem das horas e trava o HWID)
  if (!activatedKeys[keyFormatada]) {
    activatedKeys[keyFormatada] = {
      hwid: hwid,
      activatedAt: agora
    };
  }

  const registro = activatedKeys[keyFormatada];

  // 4. BLOQUEIO DE HWID: Impede uso em outro dispositivo
  if (registro.hwid !== hwid) {
    return res.status(200).json({ 
      success: false, 
      message: 'Acesso negado! Esta chave já está vinculada a outro celular.' 
    });
  }

  // 5. SE FOR PERMANENTE: Libera sem verificar tempo de expiração
  if (duracao === 'perm') {
    return res.status(200).json({ success: true, message: 'Licença vitalícia ativa!' });
  }

  // 6. VALIDAÇÃO DO TEMPO DECORRIDO (Calculado em dias a partir do primeiro login)
  const diasDuracao = parseInt(duracao.replace(/[^0-9]/g, '')) || 1;
  const tempoLimiteMs = diasDuracao * 24 * 60 * 60 * 1000;
  const tempoDecorrido = agora - registro.activatedAt;

  if (tempoDecorrido > tempoLimiteMs) {
    return res.status(200).json({ success: false, message: 'Sua licença expirou!' });
  }

  return res.status(200).json({ success: true, message: 'Licença ativa com sucesso!' });
}
