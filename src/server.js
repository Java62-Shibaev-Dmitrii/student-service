import express from 'express';
import dotenv from 'dotenv';
import studentRoutes from "./routes/studentRoutes.js";
import {MongoClient} from 'mongodb';
import {init} from "./repository/studentRepository.js";

dotenv.config();
const port = process.env.PORT || 3000;
const app = express();
const client = new MongoClient(process.env.MONGO_URI);



app.use(express.json());

app.use('', studentRoutes);



app.use((req,res) => res.status(404).type('text/html; charset=utf-8').send('404 Not Found!!!!'));

async function startServer() {
    try {
        await client.connect();
        const database = client.db(process.env.DB_NAME);
        init(database);
        app.listen(port, () => console.log(`Server running on port ${port}. Press Ctrl+C to quit`));
    } catch (error) {
        console.log('Failed connecting to MongoDb: ',error);
    }
}

startServer();