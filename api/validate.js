// Armazena as ativações em memória (Primeira data de uso + HWID do celular)
const activatedKeys = {};

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Método não permitido' });
  }

  const { key, hwid } = req.body || {};

  if (!key) {
    return res.status(400).json({ success: false, message: 'Chave não informada' });
  }

  // CONFIGURAÇÃO DAS CHAVES E SEUS TEMPOS (1d = 1 dia, 7d = 7 dias, 30d = 30 dias, perm = permanente)
  const keysDatabase = {
    // CHAVES ANTIGAS
    "CHUCKY-CLIENTE-1": "30d",
    "CHUCKY-CLIENTE-2": "30d",
    "CHUCKY-VIP-TESTE": "1d",
    "GENERAL-XITER-PERM": "perm",

    // CHAVES DE 30 DIAS (Contam 30 dias a partir do 1º clique)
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
    "CHUCKY-CHEAT-30DIA-L1W9Q7R3": "30d",

    // CHAVES DE 7 DIAS (Contam 7 dias a partir do 1º clique)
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

    // CHAVES DE 1 DIA (Contam 24 Horas a partir do 1º clique)
    "CHUCKY-CHEAT-1DIA-9K2M7P4X": "1d",
    "CHUCKY-CHEAT-1DIA-L8N3V1R6": "1d",
    "CHUCKY-CHEAT-1DIA-5T9Q2W8J": "1d",
    "CHUCKY-CHEAT-1DIA-H7B4F9K1": "1d",
    "CHUCKY-CHEAT-1DIA-P3X8M2L0": "1d",
    "CHUCKY-CHEAT-1DIA-R6V1N4T9": "1d",
    "CHUCKY-CHEAT-1DIA-Z5J9W3Q8": "1d",
    "CHUCKY-CHEAT-1DIA-2M8K4P7X": "1d",
    "CHUCKY-CHEAT-1DIA-F9L3V8R1": "1d",
    "CHUCKY-CHEAT-1DIA-W7T2Q9J4": "1d",
    "CHUCKY-CHEAT-1DIA-8B4H9K3P": "1d",
    "CHUCKY-CHEAT-1DIA-X3P7M1L9": "1d",
    "CHUCKY-CHEAT-1DIA-1V6R9T4N": "1d",
    "CHUCKY-CHEAT-1DIA-9J5W2Q8Z": "1d",
    "CHUCKY-CHEAT-1DIA-4K8M3P7X": "1d",
    "CHUCKY-CHEAT-1DIA-3L9V1R8F": "1d",
    "CHUCKY-CHEAT-1DIA-2Q7W9J4T": "1d",
    "CHUCKY-CHEAT-1DIA-9H4B8K3P": "1d",
    "CHUCKY-CHEAT-1DIA-7M3X1L9P": "1d",
    "CHUCKY-CHEAT-1DIA-6R1V4T9N": "1d",
    "CHUCKY-CHEAT-1DIA-5W9J3Q8Z": "1d",
    "CHUCKY-CHEAT-1DIA-8M2K7P4X": "1d",
    "CHUCKY-CHEAT-1DIA-1V9L3R8F": "1d",
    "CHUCKY-CHEAT-1DIA-7Q2W8J4T": "1d",
    "CHUCKY-CHEAT-1DIA-4B9H3K8P": "1d",
    "CHUCKY-CHEAT-1DIA-3X8M1L9P": "1d",
    "CHUCKY-CHEAT-1DIA-9R6V4T1N": "1d",
    "CHUCKY-CHEAT-1DIA-2W5J8Q3Z": "1d",
    "CHUCKY-CHEAT-1DIA-8K4M7P2X": "1d",
    "CHUCKY-CHEAT-1DIA-1L9V8R3F": "1d"
  };

  const keyFormatada = key.trim().toUpperCase();

  // 1. Verifica se a chave existe
  if (!keysDatabase[keyFormatada]) {
    return res.status(200).json({ success: false, message: 'Chave inválida ou inexistente!' });
  }

  const duracao = keysDatabase[keyFormatada]; // '1d', '7d', '30d' ou 'perm'
  const agora = Date.now();

  // 2. Primeira vez que a chave é usada no app
  if (!activatedKeys[keyFormatada]) {
    activatedKeys[keyFormatada] = {
      hwid: hwid || null,
      activatedAt: agora
    };
  }

  const registro = activatedKeys[keyFormatada];

  // 3. Verifica se a chave está sendo usada em outro celular
  if (hwid && registro.hwid && registro.hwid !== hwid) {
    return res.status(200).json({ success: false, message: 'Chave já em uso em outro celular!' });
  }

  // 4. Se a chave for permanente, aprova direto
  if (duracao === 'perm') {
    return res.status(200).json({ success: true, message: 'Licença vitalícia ativa!' });
  }

  // 5. Calcula o tempo limite de uso (1 dia = 86400000 ms)
  const diasDuracao = parseInt(duracao.replace('d', '')) || 1;
  const tempoLimiteMs = diasDuracao * 24 * 60 * 60 * 1000;
  const tempoDecorrido = agora - registro.activatedAt;

  if (tempoDecorrido > tempoLimiteMs) {
    return res.status(200).json({ success: false, message: 'Sua licença expirou!' });
  }

  return res.status(200).json({ success: true, message: 'Licença ativa!' });
}
