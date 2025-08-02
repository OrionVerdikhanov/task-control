import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { useState } from 'react';
import api from '@/services/api';
import { Task, Comment } from '@/types';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import {
    FiArrowLeft,
    FiEdit,
    FiTrash2,
    FiPaperclip,
    FiSend,
    FiDownload,
    FiClock,
    FiUser,
} from 'react-icons/fi';

export default function TaskDetailPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const [comment, setComment] = useState('');

    const { data: task, isLoading } = useQuery<Task>(
        ['task', id],
        async () => {
            const response = await api.get(`/tasks/${id}`);
            return response.data;
        }
    );

    const updateTaskMutation = useMutation(
        (data: Partial<Task>) => api.put(`/tasks/${id}`, data),
        {
            onSuccess: () => {
                queryClient.invalidateQueries(['task', id]);
                toast.success('Задача обновлена');
            },
        }
    );

    const addCommentMutation = useMutation(
        (content: string) => api.post('/comments', { taskId: id, content }),
        {
            onSuccess: () => {
                queryClient.invalidateQueries(['task', id]);
                setComment('');
                toast.success('Комментарий добавлен');
            },
        }
    );

    const handleStatusChange = (status: string) => {
        updateTaskMutation.mutate({ status });
    };

    const handleCommentSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (comment.trim()) {
            addCommentMutation.mutate(comment);
        }
    };

    if (isLoading || !task) {
        return <div>Загрузка...</div>;
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-5xl mx-auto"
        >
            <button
                onClick={() => navigate('/tasks')}
                className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
            >
                <FiArrowLeft className="w-4 h-4 mr-2" />
                Назад к задачам
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="card p-6">
                        <div className="flex items-start justify-between mb-4">
                            <h1 className="text-2xl font-bold text-gray-900">{task.title}</h1>
                            <div className="flex items-center space-x-2">
                                <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                                    <FiEdit className="w-5 h-5" />
                                </button>
                                <button className="p-2 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50">
                                    <FiTrash2 className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        <div className="prose max-w-none text-gray-600 mb-6">
                            {task.description}
                        </div>

                        {/* Attachments */}
                        {task.attachments.length > 0 && (
                            <div className="border-t pt-6">
                                <h3 className="font-semibold text-gray-900 mb-3">Вложения</h3>
                                <div className="space-y-2">
                                    {task.attachments.map((attachment) => (
                                        <a
                                            key={attachment.id}
                                            href={`/api/attachments/${attachment.id}/download`}
                                            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100"
                                        >
                                            <div className="flex items-center">
                                                <FiPaperclip className="w-4 h-4 text-gray-400 mr-2" />
                                                <span className="text-sm font### frontend/src/pages/DashboardPage.tsx
```typescript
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
    { name: 'На проверке', value: tasks.filter(t => t.status === TaskStatus.ON_REVIEW).length },
    { name: 'Завершены', value: stats.completed },
  ];

  const recentTasks = tasks
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const upcomingTasks = tasks
    .filter(t => t.status !== TaskStatus.COMPLETED && t.status !== TaskStatus.CANCELLED)
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 5);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Дашборд</h1>

                                            {/* Statistics Cards */}
                                            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                                                <motion.div
                                                    initial={{ opacity: 0, y: 20 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: 0.1 }}
                                                    className="card p-6"
                                                >
                                                    <div className="flex items-center justify-between">
                                                        <div>
                                                            <p className="text-sm font-medium text-gray-600">Всего задач</p>
                                                            <p className="text-3xl font-bold text-gray-900 mt-2">{stats.total}</p>
                                                        </div>
                                                        <div className="bg-primary-100 p-3 rounded-lg">
                                                            <FiCheckCircle className="w-6 h-6 text-primary-600" />
                                                        </div>
                                                    </div>
                                                </motion.div>

                                                <motion.div
                                                    initial={{ opacity: 0, y: 20 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: 0.2 }}
                                                    className="card p-6"
                                                >
                                                    <div className="flex items-center justify-between">
                                                        <div>
                                                            <p className="text-sm font-medium text-gray-600">Новые</p>
                                                            <p className="text-3xl font-bold text-blue-600 mt-2">{stats.new}</p>
                                                        </div>
                                                        <div className="bg-blue-100 p-3 rounded-lg">
                                                            <FiAlertCircle className="w-6 h-6 text-blue-600" />
                                                        </div>
                                                    </div>
                                                </motion.div>

                                                <motion.div
                                                    initial={{ opacity: 0, y: 20 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: 0.3 }}
                                                    className="card p-6"
                                                >
                                                    <div className="flex items-center justify-between">
                                                        <div>
                                                            <p className="text-sm font-medium text-gray-600">В работе</p>
                                                            <p className="text-3xl font-bold text-yellow-600 mt-2">{stats.inProgress}</p>
                                                        </div>
                                                        <div className="bg-yellow-100 p-3 rounded-lg">
                                                            <FiClock className="w-6 h-6 text-yellow-600" />
                                                        </div>
                                                    </div>
                                                </motion.div>

                                                <motion.div
                                                    initial={{ opacity: 0, y: 20 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: 0.4 }}
                                                    className="card p-6"
                                                >
                                                    <div className="flex items-center justify-between">
                                                        <div>
                                                            <p className="text-sm font-medium text-gray-600">Завершены</p>
                                                            <p className="text-3xl font-bold text-green-600 mt-2">{stats.completed}</p>
                                                        </div>
                                                        <div className="bg-green-100 p-3 rounded-lg">
                                                            <FiTrendingUp className="w-6 h-6 text-green-600" />
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            </div>

                                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                                {/* Chart */}
                                                <motion.div
                                                    initial={{ opacity: 0, x: -20 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: 0.5 }}
                                                    className="card p-6"
                                                >
                                                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Статистика задач</h2>
                                                    <ResponsiveContainer width="100%" height={300}>
                                                        <BarChart data={chartData}>
                                                            <CartesianGrid strokeDasharray="3 3" />
                                                            <XAxis dataKey="name" />
                                                            <YAxis />
                                                            <Tooltip />
                                                            <Bar dataKey="value" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
                                                        </BarChart>
                                                    </ResponsiveContainer>
                                                </motion.div>

                                                {/* Recent Tasks */}
                                                <motion.div
                                                    initial={{ opacity: 0, x: 20 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: 0.6 }}
                                                    className="card p-6"
                                                >
                                                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Последние задачи</h2>
                                                    <div className="space-y-3">
                                                        {recentTasks.map((task) => (
                                                            <div key={task.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                                                <div>
                                                                    <p className="font-medium text-gray-900">{task.title}</p>
                                                                    <p className="text-sm text-gray-500">
                                                                        {format(new Date(task.createdAt), 'dd MMM yyyy', { locale: ru })}
                                                                    </p>
                                                                </div>
                                                                <span className={`
                  px-2 py-1 text-xs font-medium rounded-full
                  ${task.status === TaskStatus.NEW ? 'bg-blue-100 text-blue-700' : ''}
                  ${task.status === TaskStatus.IN_PROGRESS ? 'bg-yellow-100 text-yellow-700' : ''}
                  ${task.status === TaskStatus.COMPLETED ? 'bg-green-100 text-green-700' : ''}
                `}>
                                                                    {task.status}
                                                                </span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </motion.div>
                                            </div>

                                            {/* Upcoming Tasks */}
                                            <motion.div
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.7 }}
                                                className="card p-6 mt-6"
                                            >
                                                <h2 className="text-lg font-semibold text-gray-900 mb-4">Ближайшие дедлайны</h2>
                                                <div className="overflow-x-auto">
                                                    <table className="w-full">
                                                        <thead>
                                                            <tr className="border-b border-gray-200">
                                                                <th className="text-left py-3 px-4 font-medium text-gray-700">Задача</th>
                                                                <th className="text-left py-3 px-4 font-medium text-gray-700">Исполнитель</th>
                                                                <th className="text-left py-3 px-4 font-medium text-gray-700">Срок</th>
                                                                <th className="text-left py-3 px-4 font-medium text-gray-700">Приоритет</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {upcomingTasks.map((task) => (
                                                                <tr key={task.id} className="border-b border-gray-100 hover:bg-gray-50">
                                                                    <td className="py-3 px-4">
                                                                        <p className="font-medium text-gray-900">{task.title}</p>
                                                                    </td>
                                                                    <td className="py-3 px-4">
                                                                        <p className="text-gray-600">
                                                                            {task.assignedTo.firstName} {task.assignedTo.lastName}
                                                                        </p>
                                                                    </td>
                                                                    <td className="py-3 px-4">
                                                                        <p className="text-gray-600">
                                                                            {format(new Date(task.dueDate), 'dd MMM yyyy', { locale: ru })}
                                                                        </p>
                                                                    </td>
                                                                    <td className="py-3 px-4">
                                                                        <span className={`
                      px-2 py-1 text-xs font-medium rounded-full
                      ${task.priority === 'urgent' ? 'bg-red-100 text-red-700' : ''}
                      ${task.priority === 'high' ? 'bg-orange-100 text-orange-700' : ''}
                      ${task.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' : ''}
                      ${task.priority === 'low' ? 'bg-gray-100 text-gray-700' : ''}
                    `}>
                                                                            {task.priority}
                                                                        </span>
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