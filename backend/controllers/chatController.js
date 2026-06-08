const apiKey = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_MODEL || 'gemini-1.5-pro';

async function chat(req, res) {
  const { prompt } = req.body;
  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required.' });
  }

  const systemPrompt = "You are a helpful chatbot for Academic Health System (AHS), a health website focused on academic and medical information. Respond professionally, accurately, and helpfully. Provide information on health topics, but always advise consulting professionals for medical advice.";

  if (!apiKey) {
    return res.json({
      message: 'No Gemini API key configured. Set GEMINI_API_KEY in backend/.env to call Gemini.',
      output: `Sebagai chatbot Academic Health System, saya siap membantu Anda dengan informasi kesehatan akademik. Anda bertanya: '${prompt}'. Untuk nasihat medis, silakan konsultasikan dengan profesional kesehatan.`,
    });
  }

  try {
    const fullPrompt = `${systemPrompt}\n\nUser: ${prompt}\nAssistant:`;
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: fullPrompt
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 512,
        }
      }),
    });

    const json = await response.json();
    if (!response.ok) {
      return res.status(500).json({ error: 'Gemini API error', details: json });
    }

    const output = json?.candidates?.[0]?.content?.parts?.[0]?.text || 'Tidak ada respons.';
    return res.json({ prompt, output });
  } catch (error) {
    return res.status(500).json({ error: 'Gemini request failed.', details: error.message });
  }
}

module.exports = {
  chat,
};
