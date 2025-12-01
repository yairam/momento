import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import OpenAI from 'openai';

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// Initialize OpenAI
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

// Initialize Database
let db;
(async () => {
    db = await open({
        filename: './server/moments.db',
        driver: sqlite3.Database
    });

    await db.exec(`
    CREATE TABLE IF NOT EXISTS moments (
      id TEXT PRIMARY KEY,
      text TEXT,
      timestamp INTEGER
    )
  `);
})();

// Routes
app.get('/api/moments', async (req, res) => {
    const moments = await db.all('SELECT * FROM moments ORDER BY timestamp DESC');
    res.json(moments);
});

app.post('/api/moments', async (req, res) => {
    const { id, text, timestamp } = req.body;
    await db.run(
        'INSERT INTO moments (id, text, timestamp) VALUES (?, ?, ?)',
        id, text, timestamp
    );
    res.json({ success: true });
});

app.delete('/api/moments/:id', async (req, res) => {
    const { id } = req.params;
    await db.run('DELETE FROM moments WHERE id = ?', id);
    res.json({ success: true });
});

app.put('/api/moments/:id', async (req, res) => {
    const { id } = req.params;
    const { text } = req.body;
    await db.run('UPDATE moments SET text = ? WHERE id = ?', text, id);
    res.json({ success: true });
});

app.post('/api/summary', async (req, res) => {
    try {
        // Get moments from the past 7 days
        const oneWeekAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
        const weeklyMoments = await db.all(
            'SELECT * FROM moments WHERE timestamp >= ? ORDER BY timestamp DESC',
            oneWeekAgo
        );

        if (weeklyMoments.length === 0) {
            return res.json({
                id: crypto.randomUUID(),
                weekStartDate: Date.now(),
                summaryText: "You haven't logged any moments this week yet. Start capturing your exciting moments to see your weekly summary!",
            });
        }

        // Create a prompt with all weekly moments
        const momentsText = weeklyMoments
            .map((m, i) => `${i + 1}. ${m.text}`)
            .join('\n');

        const prompt = `You are a thoughtful life coach helping someone reflect on their week. Below are the exciting moments they logged this week:

${momentsText}

Please write a warm, encouraging summary of their week (2-3 sentences) that:
- Highlights patterns or themes you notice
- Celebrates their wins and experiences
- Encourages them to keep capturing these moments

Keep the tone personal, uplifting, and concise.`;

        // Call OpenAI API
        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [
                {
                    role: 'system',
                    content: 'You are a supportive life coach who helps people reflect on their experiences with warmth and encouragement.'
                },
                {
                    role: 'user',
                    content: prompt
                }
            ],
            temperature: 0.7,
            max_tokens: 200,
        });

        const summaryText = completion.choices[0].message.content;

        res.json({
            id: crypto.randomUUID(),
            weekStartDate: Date.now(),
            summaryText,
        });
    } catch (error) {
        console.error('Error generating summary:', error);

        // Fallback to mock summary if OpenAI fails
        res.json({
            id: crypto.randomUUID(),
            weekStartDate: Date.now(),
            summaryText: "Unable to generate AI summary at this time. Please check your API key configuration and try again.",
        });
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
