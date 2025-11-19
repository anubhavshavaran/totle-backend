import express from 'express';
import { promises as fs } from 'fs';
import path from 'path';
import cors from 'cors';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
    path: path.join(__dirname, '../.env')
});

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, '../data/topics.json');

app.get('/api/topics', async (req, res) => {
    try {
        const { search, sort } = req.query;

        const data = await fs.readFile(DATA_FILE, 'utf8');
        let topics = JSON.parse(data);

        if (search) {
            const query = search.toLowerCase();
            topics = topics.filter(topic => 
                topic.name.toLowerCase().includes(query)
            );
        } else {
            return res.status(400).json({ error: "Search query parameter is required" });
        }

        if (sort) {
            const sortKey = sort.toLowerCase();

            topics.sort((a, b) => {
                if (sortKey === 'name') {
                    return a.name.localeCompare(b.name);
                } 
                else if (sortKey === 'category') {
                    return a.category.localeCompare(b.category);
                } 
                else if (sortKey === 'id') {
                    return a.id - b.id;
                }
                return 0;
            });
        }

        res.status(200).json(topics);

    } catch (error) {
        console.error("Error processing request:", error);
        res.status(500).json({ 
            error: "Internal Server Error", 
            details: "Unable to retrieve topics." 
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});