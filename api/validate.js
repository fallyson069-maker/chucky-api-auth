export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Método não permitido' });
  }

  const { key } = req.body || {};

  if (!key) {
    return res.status(400).json({ success: false, message: 'Chave não informada' });
  }

  // BANCO DE DADOS DE KEYS COM DATA DE EXPIRAÇÃO (Ano-Mês-Dia)
  const keysDatabase = {
    "CHUCKY-1DIA-TESTE": "2026-09-01",     // Expira dia 01/09/2026
    "CHUCKY-7DIAS-VIP":  "2026-09-07",     // Expira dia 07/09/2026
    "CHUCKY-30DIAS-VIP": "2026-09-30",     // Expira dia 30/09/2026
    "GENERAL-XITER-PERM": "2099-12-31"      // Permanente (expira em 2099)
  };

  const keyFormatada = key.trim().toUpperCase();

  // 1. Verifica se a chave existe no sistema
  if (!keysDatabase[keyFormatada]) {
    return res.status(200).json({ success: false, message: 'Chave inválida ou não encontrada!' });
  }

  // 2. Compara a data de expiração com a data/hora atual de Brasília
  const dataExpiracaoStr = keysDatabase[keyFormatada]; // Formato "YYYY-MM-DD"
  const dataExpiracao = new Date(`${dataExpiracaoStr}T23:59:59-03:00`); // Valida até 23:59 do dia
  const dataAtual = new Date();

  if (dataAtual > dataExpiracao) {
    return res.status(200).json({ success: false, message: 'Sua licença expirou!' });
  }

  return res.status(200).json({ success: true, message: 'Licença ativa!' });
}
