import { useState } from 'react';
import { useQuery } from 'react-query';
import { DndContext, DragEndEvent, DragOverlay } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import api from '@/services/api';
import { Task, TaskStatus } from '@/types';
import TaskCard from '@/components/TaskCard';
import CreateTaskModal from '@/components/CreateTaskModal';
import { FiPlus, FiFilter } from 'react-icons/fi';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const statusColumns = [
    { id: TaskStatus.NEW, title: 'Новые', color: 'bg-blue-500' },
    { id: TaskStatus.IN_PROGRESS, title: 'В работе', color: 'bg-yellow-500' },
    { id: TaskStatus.ON_REVIEW, title: 'На проверке', color: 'bg-purple-500' },
    { id: TaskStatus.COMPLETED, title: 'Завершены', color: 'bg-green-500' },
];

export default function TasksPage() {
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [activeId, setActiveId] = useState<string | null>(null);

    const { data: tasks = [], refetch } = useQuery<Task[]>('tasks', async () => {
        const response = await api.get('/tasks');
        return response.data;
    });

    const handleDragEnd = async (event: DragEndEvent) => {
        const { active, over } = event;

        if (!over || active.id === over.id) {
            setActiveId(null);
            return;
        }

        const taskId = active.id as string;
        const newStatus = over.id as TaskStatus;

        try {
            await api.put(`/tasks/${taskId}`, { status: newStatus });
            toast.success('Статус задачи обновлен');
            refetch();
        } catch (error) {
            toast.error('Ошибка при обновлении статуса');
        }

        setActiveId(null);
    };

    const getTasksByStatus = (status: TaskStatus) => {
        return tasks.filter(task => task.status === status);
    };

    return (
        <div className="h-full">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Задачи</h1>
                <div className="flex items-center space-x-4">
                    <button className="btn-secondary">
                        <FiFilter className="w-4 h-4 mr-2" />
                        Фильтры
                    </button>
                    <button
                        onClick={() => setIsCreateModalOpen(true)}
                        className="btn-primary"
                    >
                        <FiPlus className="w-4 h-4 mr-2" />
                        Новая задача
                    </button>
                </div>
            </div>

            <DndContext onDragEnd={handleDragEnd} onDragStart={(e) => setActiveId(e.active.id as string)}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {statusColumns.map((column) => (
                        <motion.div
                            key={column.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex flex-col h-full"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-semibold text-gray-700">{column.title}</h3>
                                <span className="text-sm text-gray-500">
                                    {getTasksByStatus(column.id).length}
                                </span>
                            </div>

                            <div className={`h-1 ${column.color} rounded-full mb-4`} />

                            <SortableContext
                                items={getTasksByStatus(column.id).map(t => t.id)}
                                strategy={verticalListSortingStrategy}
                            >
                                <div className="flex-1 space-y-3">
                                    {getTasksByStatus(column.id).map((task) => (
                                        <TaskCard key={task.id} task={task} />
                                    ))}
                                </div>
                            </SortableContext>
                        </motion.div>
                    ))}
                </div>

                <DragOverlay>
                    {activeId ? (
                        <div className="opacity-80">
                            <TaskCard task={tasks.find(t => t.id === activeId)!} />
                        </div>
                    ) : null}
                </DragOverlay>
            </DndContext>

            <CreateTaskModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onSuccess={() => {
                    refetch();
                    setIsCreateModalOpen(false);
                }}
            />
        </div>
    );
}