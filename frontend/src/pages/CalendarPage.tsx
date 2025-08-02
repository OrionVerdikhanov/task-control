import { useState } from 'react';
import { useQuery } from 'react-query';
import Calendar from 'react-calendar';
import { motion } from 'framer-motion';
import api from '@/services/api';
import { Task, TaskStatus } from '@/types';
import { format, isSameDay } from 'date-fns';
import { ru } from 'date-fns/locale';
import 'react-calendar/dist/Calendar.css';

export default function CalendarPage() {
    const [selectedDate, setSelectedDate] = useState(new Date());

    const { data: tasks = [] } = useQuery<Task[]>('tasks', async () => {
        const response = await api.get('/tasks');
        return response.data;
    });

    const getTasksForDate = (date: Date) => {
        return tasks.filter(task => isSameDay(new Date(task.dueDate), date));
    };

    const tasksForSelectedDate = getTasksForDate(selectedDate);

    const tileContent = ({ date, view }: any) => {
        if (view === 'month') {
            const dayTasks = getTasksForDate(date);
            if (dayTasks.length > 0) {
                return (
                    <div className="flex justify-center mt-1">
                        <div className="flex space-x-1">
                            {dayTasks.slice(0, 3).map((_, index) => (
                                <div
                                    key={index}
                                    className="w-1.5 h-1.5 bg-primary-500 rounded-full"
                                />
                            ))}
                        </div>
                    </div>
                );
            }
        }
        return null;
    };

    const getStatusColor = (status: TaskStatus) => {
        const colors = {
            [TaskStatus.NEW]: 'bg-blue-100 text-blue-700',
            [TaskStatus.IN_PROGRESS]: 'bg-yellow-100 text-yellow-700',
            [TaskStatus.ON_REVIEW]: 'bg-purple-100 text-purple-700',
            [TaskStatus.COMPLETED]: 'bg-green-100 text-green-700',
            [TaskStatus.CANCELLED]: 'bg-gray-100 text-gray-700',
        };
        return colors[status];
    };

    const getPriorityColor = (priority: string) => {
        const colors = {
            urgent: 'bg-red-100 text-red-700',
            high: 'bg-orange-100 text-orange-700',
            medium: 'bg-yellow-100 text-yellow-700',
            low: 'bg-gray-100 text-gray-700',
        };
        return colors[priority] || 'bg-gray-100 text-gray-700';
    };

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Календарь задач</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="lg:col-span-2"
                >
                    <div className="card p-6">
                        <Calendar
                            onChange={(value) => setSelectedDate(value as Date)}
                            value={selectedDate}
                            locale="ru-RU"
                            tileContent={tileContent}
                            className="react-calendar"
                        />
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-4"
                >
                    <div className="card p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">
                            Задачи на {format(selectedDate, 'dd MMMM yyyy', { locale: ru })}
                        </h2>

                        {tasksForSelectedDate.length === 0 ? (
                            <p className="text-gray-500 text-center py-8">
                                На эту дату нет запланированных задач
                            </p>
                        ) : (
                            <div className="space-y-3">
                                {tasksForSelectedDate.map((task) => (
                                    <div
                                        key={task.id}
                                        className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                                        onClick={() => window.location.href = `/tasks/${task.id}`}
                                    >
                                        <h4 className="font-medium text-gray-900 mb-2">{task.title}</h4>

                                        <div className="flex items-center justify-between mb-2">
                                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(task.status)}`}>
                                                {task.status}
                                            </span>
                                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(task.priority)}`}>
                                                {task.priority}
                                            </span>
                                        </div>

                                        <div className="flex items-center text-sm text-gray-600">
                                            <img
                                                src={`https://ui-avatars.com/api/?name=${task.assignedTo.firstName}+${task.assignedTo.lastName}&background=0ea5e9&color=fff&size=24`}
                                                alt=""
                                                className="w-6 h-6 rounded-full mr-2"
                                            />
                                            <span>{task.assignedTo.firstName} {task.assignedTo.lastName}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="card p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Статистика месяца</h3>
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Всего задач:</span>
                                <span className="font-medium">{tasks.length}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Завершено:</span>
                                <span className="font-medium text-green-600">
                                    {tasks.filter(t => t.status === TaskStatus.COMPLETED).length}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">В работе:</span>
                                <span className="font-medium text-yellow-600">
                                    {tasks.filter(t => t.status === TaskStatus.IN_PROGRESS).length}
                                </span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}