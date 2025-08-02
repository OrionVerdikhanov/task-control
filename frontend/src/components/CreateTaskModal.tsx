import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { useForm } from 'react-hook-form';
import { useQuery } from 'react-query';
import api from '@/services/api';
import { User, TaskPriority } from '@/types';
import toast from 'react-hot-toast';
import { FiX } from 'react-icons/fi';

interface CreateTaskModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

interface TaskForm {
    title: string;
    description: string;
    assignedToId: string;
    priority: TaskPriority;
    dueDate: string;
}

export default function CreateTaskModal({ isOpen, onClose, onSuccess }: CreateTaskModalProps) {
    const { data: users = [] } = useQuery<User[]>('users', async () => {
        const response = await api.get('/users');
        return response.data;
    });

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<TaskForm>();

    const onSubmit = async (data: TaskForm) => {
        try {
            await api.post('/tasks', data);
            toast.success('Задача создана успешно');
            reset();
            onSuccess();
        } catch (error) {
            toast.error('Ошибка при создании задачи');
        }
    };

    return (
        <Transition appear show={isOpen} as={Fragment}>
            <Dialog as="div" className="relative z-50" onClose={onClose}>
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-black bg-opacity-25" />
                </Transition.Child>

                <div className="fixed inset-0 overflow-y-auto">
                    <div className="flex min-h-full items-center justify-center p-4 text-center">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 scale-95"
                            enterTo="opacity-100 scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-95"
                        >
                            <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                                <Dialog.Title as="div" className="flex items-center justify-between mb-6">
                                    <h3 className="text-lg font-semibold text-gray-900">Создать новую задачу</h3>
                                    <button
                                        onClick={onClose}
                                        className="text-gray-400 hover:text-gray-500 transition-colors"
                                    >
                                        <FiX className="w-6 h-6" />
                                    </button>
                                </Dialog.Title>

                                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                                    <div>
                                        <label className="label">Название задачи</label>
                                        <input
                                            type="text"
                                            {...register('title', { required: 'Название обязательно' })}
                                            className="input"
                                            placeholder="Введите название задачи"
                                        />
                                        {errors.title && (
                                            <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="label">Описание</label>
                                        <textarea
                                            {...register('description', { required: 'Описание обязательно' })}
                                            className="input min-h-[100px]"
                                            placeholder="Введите описание задачи"
                                        />
                                        {errors.description && (
                                            <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="label">Исполнитель</label>
                                            <select
                                                {...register('assignedToId', { required: 'Выберите исполнителя' })}
                                                className="input"
                                            >
                                                <option value="">Выберите исполнителя</option>
                                                {users.map((user) => (
                                                    <option key={user.id} value={user.id}>
                                                        {user.firstName} {user.lastName}
                                                    </option>
                                                ))}
                                            </select>
                                            {errors.assignedToId && (
                                                <p className="mt-1 text-sm text-red-600">{errors.assignedToId.message}</p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="label">Приоритет</label>
                                            <select
                                                {...register('priority', { required: 'Выберите приоритет' })}
                                                className="input"
                                            >
                                                <option value={TaskPriority.LOW}>Низкий</option>
                                                <option value={TaskPriority.MEDIUM}>Средний</option>
                                                <option value={TaskPriority.HIGH}>Высокий</option>
                                                <option value={TaskPriority.URGENT}>Срочный</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="label">Срок выполнения</label>
                                        <input
                                            type="date"
                                            {...register('dueDate', { required: 'Укажите срок выполнения' })}
                                            className="input"
                                            min={new Date().toISOString().split('T')[0]}
                                        />
                                        {errors.dueDate && (
                                            <p className="mt-1 text-sm text-red-600">{errors.dueDate.message}</p>
                                        )}
                                    </div>

                                    <div className="flex justify-end space-x-3 pt-4">
                                        <button type="button" onClick={onClose} className="btn-secondary">
                                            Отмена
                                        </button>
                                        <button type="submit" disabled={isSubmitting} className="btn-primary">
                                            {isSubmitting ? 'Создание...' : 'Создать задачу'}
                                        </button>
                                    </div>
                                </form>
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition>
    );
}
```# Платформа "Контроль исполнения поручений"

## Backend

### backend/package.json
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