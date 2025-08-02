import 'dotenv/config';
import { DataSource } from 'typeorm';
import { User } from '../modules/users/user.entity';
import { Task } from '../modules/tasks/task.entity';
import { Comment } from '../modules/comments/comment.entity';
import { Attachment } from '../modules/attachments/attachment.entity';

export const AppDataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || '5432', 10),
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    synchronize: process.env.NODE_ENV !== 'production',
    logging: process.env.NODE_ENV === 'development',
    entities: [User, Task, Comment, Attachment],
    migrations: ['src/migrations/*.ts'],
    subscribers: ['src/subscribers/*.ts']
});