export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Método não permitido' });
  }

  const { key } = req.body || {};

  // ADICIONE OU REMOVA SUAS KEYS AQUI:
  const validKeys = [
    "CHUCKY-VIP-01",
    "CHUCKY-VIP-02",
    "GENERAL-XITER-2026"
  ];

  if (!key) {
    return res.status(400).json({ success: false, message: 'Chave não informada' });
  }

  const keyFormatada = key.trim().toUpperCase();

  if (validKeys.includes(keyFormatada)) {
    return res.status(200).json({ success: true, message: 'Licença ativa!' });
  } else {
    return res.status(200).json({ success: false, message: 'Chave inválida ou expirada!' });
  }
}
