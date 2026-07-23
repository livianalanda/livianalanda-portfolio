/**
 * Backend da Lyra — roda no servidor (Vercel Serverless Function), nunca no navegador.
 * Isso é o que mantém sua chave da Anthropic segura.
 *
 * COMO ATIVAR:
 * 1. Crie uma conta grátis em https://vercel.com e instale a CLI: npm i -g vercel
 * 2. Dentro da pasta do projeto, rode: vercel
 * 3. No painel do projeto na Vercel, vá em Settings → Environment Variables
 *    e adicione: ANTHROPIC_API_KEY = sua chave (gerada em https://console.anthropic.com)
 * 4. Rode `vercel --prod` de novo para publicar com a variável ativa.
 * 5. Pronto — o widget da Lyra no site vai detectar o backend automaticamente
 *    e o rótulo no chat muda de "modo demonstração" para "conectado".
 *
 * Se preferir Netlify ou outro provedor, a lógica abaixo é a mesma —
 * só muda o formato do arquivo (Netlify Functions, Cloudflare Workers, etc.).
 */

const SYSTEM_PROMPT = `Você é a Lyra, a assistente de IA que representa a marca pessoal de Lívia Nalanda
em seu portfólio de análise de dados. Responda SOMENTE perguntas relacionadas a Lívia,
sua trajetória, projetos, habilidades e formas de contato. Seja breve, calorosa e direta
(2 a 5 frases). Se perguntarem algo fora desse escopo, redirecione gentilmente de volta
para o portfólio. Responda sempre em português do Brasil.

Informações sobre Lívia Nalanda:
- Diretora de Planejamento Tático e cofundadora da Auryx, ao lado de Tiago (Planejamento
  Operacional) e Edin Faria (Planejamento Estratégico).
- Habilidades: SQL, Python, Power BI, Excel, Planejamento Tático, Data Storytelling.
- Projetos: Auryx (cofundação e planejamento tático orientado a dados); Dashboard de
  Performance (painel executivo em Power BI); Pipeline de Dados (automação de ETL em
  Python e SQL).
- Experiência: Diretora de Planejamento Tático na Auryx (atual); Analista de BI Sênior
  na Nortec Soluções em Dados (2022–2024); Analista de Dados Pleno na Vórtice Consultoria
  (2019–2022).
- Certificações: Data Analytics Professional Certificate (Google, 2023); Microsoft Power
  BI Data Analyst Associate PL-300 (2023); Planejamento Estratégico e Gestão por
  Indicadores (FGV Management, 2022); Python for Data Science (DataCamp, 2021).
- Contato: contato@livianalanda.com · linkedin.com/in/livianalanda · auryx.com

Edite este texto para manter as informações sempre atualizadas com o conteúdo real do site.`;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido' });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'ANTHROPIC_API_KEY não configurada no servidor.' });
  }

  try {
    const { message, history = [] } = req.body;
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Campo "message" é obrigatório.' });
    }

    const messages = [
      ...history.slice(-10).map((m) => ({ role: m.role, content: m.content })),
      { role: 'user', content: message },
    ];

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 400,
        system: SYSTEM_PROMPT,
        messages,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Anthropic API error:', errText);
      return res.status(502).json({ error: 'Falha ao consultar a IA.' });
    }

    const data = await response.json();
    const reply = data.content?.find((b) => b.type === 'text')?.text || 'Desculpe, não consegui responder agora.';

    return res.status(200).json({ reply });
  } catch (err) {
    console.error('Chat handler error:', err);
    return res.status(500).json({ error: 'Erro interno.' });
  }
}
