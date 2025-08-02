import { useQuery } from 'react-query';
import { motion } from 'framer-motion';
import api from '@/services/api';
import { Task, TaskStatus } from '@/types';
import { FiCheckCircle, FiClock, FiAlertCircle, FiTrendingUp } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

export default function DashboardPage() {
    const { data: tasks = [] } = useQuery<Task[]>('tasks', async () => {
        const response = await api.get('/tasks');
        return response.data;
    });

    const stats = {
        total: tasks.length,
        new: tasks.filter(t => t.status === TaskStatus.NEW).length,
        inProgress: tasks.filter(t => t.status === TaskStatus.IN_PROGRESS).length,
        completed: tasks.filter(t => t.status === TaskStatus.COMPLETED).length,
    };

    const chartData = [
        { name: 'Новые', value: stats.new },
        { name: 'В работе', value: stats.inProgress },
        {
            name: 'На провер# Платформа "Контроль исполнения поручений"

## Backend

### backend / package.json
                ```json
{
  "name": "task-control-backend",
  "version": "1.0.0",
  "scripts": {
    "dev": "nodemon --exec ts-node src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js",
    "test": "jest",
    "lint": "eslint src/**/*.ts"
  },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "helmet": "^7.1.0",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.2",
    "pg": "^8.11.3",
    "typeorm": "^0.3.17",
    "socket.io": "^4.6.2",
    "multer": "^1.4.5-lts.1",
    "express-validator": "^7.0.1",
    "winston": "^3.11.0",
    "dotenv": "^16.3.1"
  },
  "devDependencies": {
    "@types/express": "^4.17.21",
    "@types/node": "^20.10.5",
    "@types/bcryptjs": "^2.4.6",
    "@types/jsonwebtoken": "^9.0.5",
    "@types/multer": "^1.4.11",
    "typescript": "^5.3.3",
    "nodemon": "^3.0.2",
    "ts-node": "^10.9.2",
    "jest": "^29.7.0",
    "@types/jest": "^29.5.11",
    "eslint": "^8.56.0"
  }
}