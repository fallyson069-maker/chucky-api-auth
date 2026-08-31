// Banco de dados temporário de registros de aparelhos vinculados (em memória na Vercel)
const registeredDevices = {};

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

  // LISTA DE CHAVES E SUAS DATAS DE EXPIRAÇÃO (YYYY-MM-DD)
  const keysDatabase = {
    "CHUCKY-CLIENTE-1": "2026-09-10",
    "CHUCKY-CLIENTE-2": "2026-09-15",
    "CHUCKY-VIP-TESTE": "2026-09-01",
    "GENERAL-XITER-PERM": "2099-12-31"
  };

  const keyFormatada = key.trim().toUpperCase();

  // 1. Verifica se a chave existe
  if (!keysDatabase[keyFormatada]) {
    return res.status(200).json({ success: false, message: 'Chave inválida ou inexistente!' });
  }

  // 2. Verifica se a chave expirou por data
  const dataExpiracaoStr = keysDatabase[keyFormatada];
  const dataExpiracao = new Date(`${dataExpiracaoStr}T23:59:59-03:00`);
  const dataAtual = new Date();

  if (dataAtual > dataExpiracao) {
    return res.status(200).json({ success: false, message: 'Sua licença expirou!' });
  }

  // 3. Trava de 1 Celular Único (HWID / UUID)
  if (hwid) {
    if (!registeredDevices[keyFormatada]) {
      // Primeira vez usando esta chave: vincula ao celular atual
      registeredDevices[keyFormatada] = hwid;
    } else if (registeredDevices[keyFormatada] !== hwid) {
      // Outro celular tentou usar a mesma chave
      return res.status(200).json({ success: false, message: 'Chave já em uso em outro celular!' });
    }
  }

  return res.status(200).json({ success: true, message: 'Licença ativa!' });
}
