import { useState } from 'react';
import { useQuery } from 'react-query';
import { motion } from 'framer-motion';
import api from '@/services/api';
import { Task, User } from '@/types';
import { format, startOfMonth, endOfMonth, eachDayOfInterval } from 'date-fns';
import { ru } from 'date-fns/locale';
import {
    BarChart,
    Bar,
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts';
import { FiDownload, FiFilter } from 'react-icons/fi';

export default function ReportsPage() {
    const [dateRange, setDateRange] = useState({
        start: startOfMonth(new Date()),
        end: endOfMonth(new Date()),
    });

    const { data: tasks = [] } = useQuery<Task[]>('tasks', async () => {
        const response = await api.get('/tasks');
        return response.data;
    });

    const { data: users = [] } = useQuery<User[]>('users', async () => {
        const response = await api.get('/users');
        return response.data;
    });

    // Статистика по статусам
    const statusData = [
        { name: 'Новые', value: tasks.filter(t => t.status === 'new').length, color: '#3B82F6' },
        { name: 'В работе', value: tasks.filter(t => t.status === 'in_progress').length, color: '#F59E0B' },
        { name: 'На проверке', value: tasks.filter(t => t.status === 'on_review').length, color: '#8B5CF6' },
        { name: 'Завершены', value: tasks.filter(t => t.status === 'completed').length, color: '#10B981' },
    ];

    // Статистика по приоритетам
    const priorityData = [
        { name: 'Низкий', value: tasks.filter(t => t.priority === 'low').length },
        { name: 'Средний', value: tasks.filter(t => t.priority === 'medium').length },
        { name: 'Высокий', value: tasks.filter(t => t.priority === 'high').length },
        { name: 'Срочный', value: tasks.filter(t => t.priority === 'urgent').length },
    ];

    // Статистика по исполнителям
    const userStats = users.map(user => ({
        name: `${user.firstName} ${user.lastName}`,
        total: tasks.filter(t => t.assignedToId === user.id).length,
        completed: tasks.filter(t => t.assignedToId === user.id && t.status === 'completed').length,
        inProgress: tasks.filter(t => t.assignedToId === user.id && t.status === 'in_progress').length,
    }));

    // Динамика создания задач
    const days = eachDayOfInterval({ start: dateRange.start, end: dateRange.end });
    const creationDynamics = days.map(day => ({
        date: format(day, 'dd MMM', { locale: ru }),
        count: tasks.filter(t =>
            format(new Date(t.createdAt), 'yyyy-MM-dd') === format(day, 'yyyy-MM-dd')
        ).length,
    }));

    const handleExport = () => {
        // Здесь можно реализовать экспорт в Excel/PDF
        console.log('Экспорт отчета');
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Отчеты и аналитика</h1>
                <div className="flex items-center space-x-4">
                    <button className="btn-secondary">
                        <FiFilter className="w-4 h-4 mr-2" />
                        Фильтры
                    </button>
                    <button onClick={handleExport} className="btn-primary">
                        <FiDownload className="w-4 h-4 mr-2" />
                        Экспорт
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                {/* Статусы задач */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="card p-6"
                >
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Распределение по статусам</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={statusData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                outerRadius={80}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {statusData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </motion.div>

                {/* Приоритеты */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="card p-6"
                >
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Распределение по приоритетам</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={priorityData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="value" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>
            </div>

            {/* Динамика создания задач */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="card p-6 mb-6"
            >
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Динамика создания задач</h2>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={creationDynamics}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="count" stroke="#0ea5e9" strokeWidth={2} />
                    </LineChart>
                </ResponsiveContainer>
            </motion.div>

            {/* Статистика по исполнителям */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="card p-6"
            >
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Статистика по исполнителям</h2>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="text-left py-3 px-4 font-medium text-gray-700">Исполнитель</th>
                                <th className="text-center py-3 px-4 font-medium text-gray-700">Всего задач</th>
                                <th className="text-center py-3 px-4 font-medium text-gray-700">В работе</th>
                                <th className="text-center py-3 px-4 font-medium text-gray-700">Завершено</th>
                                <th className="text-center py-3 px-4 font-medium text-gray-700">Эффективность</th>
                            </tr>
                        </thead>
                        <tbody>
                            {userStats.map((user, index) => (
                                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                                    <td className="py-3 px-4 font-medium text-gray-900">{user.name}</td>
                                    <td className="py-3 px-4 text-center">{user.total}</td>
                                    <td className="py-3 px-4 text-center">
                                        <span className="text-yellow-600 font-medium">{user.inProgress}</span>
                                    </td>
                                    <td className="py-3 px-4 text-center">
                                        <span className="text-green-600 font-medium">{user.completed}</span>
                                    </td>
                                    <td className="py-3 px-4 text-center">
                                        <div className="flex items-center justify-center">
                                            <div className="w-24 bg-gray-200 rounded-full h-2">
                                                <div
                                                    className="bg-green-500 h-2 rounded-full"
                                                    style={{ width: `${user.total > 0 ? (user.completed / user.total) * 100 : 0}%` }}
                                                />
                                            </div>
                                            <span className="ml-2 text-sm text-gray-600">
                                                {user.total > 0 ? Math.round((user.completed / user.total) * 100) : 0}%
                                            </span>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>
        </div>
    );
}