import express from 'express';
import { AppDataSource } from './data-source';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

AppDataSource.initialize()
  .then(() => {
    console.log('Data Source has been initialized!');
    
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
    })
    .catch((err) => {
        console.error('Error during Data Source initialization', err);
    });