import { DataSource } from 'typeorm';
import dotenv from 'dotenv';

dotenv.config();

const AppDataSource = new DataSource({
    type: 'postgres', // or your database type
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    synchronize: true, // set to false in production
    logging: false,
    entities: [
        // specify your entities here
    ],
    migrations: [
        // specify your migrations here
    ],
    subscribers: [
        // specify your subscribers here
    ],
});

export { AppDataSource };