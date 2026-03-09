const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.post('/api/ask', async (req, res) => {
    const { prompt } = req.body;

    if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
    }

    try {
        console.log(`[+] Sending prompt to Qwen: "${prompt}"`);

        const response = await fetch('http://127.0.0.1:11434/api/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: 'qwen2.5-coder:latest', 
                prompt: prompt,
                stream: false 
            })
        });

        if (!response.ok) {
            throw new Error(`Ollama API error: ${response.statusText}`);
        }

        const data = await response.json();
        res.json({ reply: data.response });

    } catch (error) {
        console.error("[-] Error connecting to Ollama:", error);
        res.status(500).json({ error: "Failed to communicate with the local AI model." });
    }
});

app.listen(PORT, () => {
    console.log(`[🚀] AI Backend running on http://localhost:${PORT}`);
});
