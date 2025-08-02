import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { useAuthStore } from '@/store/auth.store';
import toast from 'react-hot-toast';
import { FiUser, FiMail, FiBriefcase, FiUsers, FiSave } from 'react-icons/fi';

interface ProfileForm {
    firstName: string;
    lastName: string;
    position: string;
    department: string;
}

export default function ProfilePage() {
    const { user, updateProfile } = useAuthStore();
    const [isEditing, setIsEditing] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<ProfileForm>({
        defaultValues: {
            firstName: user?.firstName || '',
            lastName: user?.lastName || '',
            position: user?.position || '',
            department: user?.department || '',
        },
    });

    const onSubmit = async (data: ProfileForm) => {
        try {
            await updateProfile(data);
            toast.success('Профиль обновлен');
            setIsEditing(false);
        } catch (error) {
            toast.error('Ошибка при обновлении профиля');
        }
    };

    const handleCancel = () => {
        reset();
        setIsEditing(false);
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Профиль пользователя</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Аватар и основная информация */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="card p-6"
                >
                    <div className="text-center">
                        <div className="relative inline-block">
                            <img
                                src={`https://ui-avatars.com/api/?name=${user?.firstName}+${user?.lastName}&background=0ea5e9&color=fff&size=128`}
                                alt=""
                                className="w-32 h-32 rounded-full mx-auto mb-4"
                            />
                            <button className="absolute bottom-0 right-0 bg-primary-600 text-white p-2 rounded-full hover:bg-primary-700">
                                <FiUser className="w-4 h-4" />
                            </button>
                        </div>
                        <h2 className="text-xl font-semibold text-gray-900">
                            {user?.firstName} {user?.lastName}
                        </h2>
                        <p className="text-gray-600 mt-1">{user?.position || user?.role}</p>

                        <div className="mt-6 space-y-2 text-left">
                            <div className="flex items-center text-gray-600">
                                <FiMail className="w-4 h-4 mr-2" />
                                <span className="text-sm">{user?.email}</span>
                            </div>
                            {user?.department && (
                                <div className="flex items-center text-gray-600">
                                    <FiUsers className="w-4 h-4 mr-2" />
                                    <span className="text-sm">{user.department}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>

                {/* Форма редактирования */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="lg:col-span-2 card p-6"
                >
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold text-gray-900">Личная информация</h3>
                        {!isEditing && (
                            <button
                                onClick={() => setIsEditing(true)}
                                className="text-primary-600 hover:text-primary-700"
                            >
                                Редактировать
                            </button>
                        )}
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="label">Имя</label>
                                <input
                                    type="text"
                                    {...register('firstName', { required: 'Имя обязательно' })}
                                    disabled={!isEditing}
                                    className="input"
                                />
                                {errors.firstName && (
                                    <p className="mt-1 text-sm text-red-600">{errors.firstName.message}</p>
                                )}
                            </div>

                            <div>
                                <label className="label">Фамилия</label>
                                <input
                                    type="text"
                                    {...register('lastName', { required: 'Фамилия обязательна' })}
                                    disabled={!isEditing}
                                    className="input"
                                />
                                {errors.lastName && (
                                    <p className="mt-1 text-sm text-red-600">{errors.lastName.message}</p>
                                )}
                            </div>
                        </div>

                        <div>
                            <label className="label">Должность</label>
                            <input
                                type="text"
                                {...register('position')}
                                disabled={!isEditing}
                                className="input"
                                placeholder="Например: Менеджер проектов"
                            />
                        </div>

                        <div>
                            <label className="label">Отдел</label>
                            <input
                                type="text"
                                {...                        <FiPaperclip className="w-4 h-4 text-gray-400 mr-2" />
                        <span className="text-sm font-medium text-gray-700">
                          {attachment.originalName}
                        </span>
                      </div>
                        <FiDownload className="w-4 h-4 text-gray-400" />
                    </a>
                  ))}
            </div>
        </div>
    )
}
          </div >

    {/* Comments */ }
    < div className = "card p-6" >
            <h3 className="font-semibold text-gray-900 mb-4">Комментарии</h3>
            
            <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
              {task.comments.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Пока нет комментариев</p>
              ) : (
                task.comments.map((comment) => (
                  <div key={comment.id} className="flex space-x-3">
                    <img
                      src={`https://ui-avatars.com/api/?name=${comment.author.firstName}+${comment.author.lastName}&background=0ea5e9&color=fff&size=40`}
                      alt=""
                      className="w-10 h-10 rounded-full flex-shrink-0"
                    />
                    <div className="flex-1">
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-gray-900">
                            {comment.author.firstName} {comment.author.lastName}
                          </span>
                          <span className="text-xs text-gray-500">
                            {format(new Date(comment.createdAt), 'dd MMM yyyy HH:mm', { locale: ru })}
                          </span>
                        </div>
                        <p className="text-gray-700">{comment.content}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handleCommentSubmit} className="flex space-x-3">
              <input
                type="text"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Написать комментарий..."
                className="input flex-1"
              />
              <button
                type="submit"
                disabled={!comment.trim() || addCommentMutation.isLoading}
                className="btn-primary"
              >
                <FiSend className="w-4 h-4" />
              </button>
            </form>
          </div >
        </div >

    {/* Sidebar */ }
    < div className = "space-y-6" >
        <div className="card p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Информация</h3>

            <div className="space-y-4">
                <div>
                    <p className="text-sm text-gray-500 mb-1">Статус</p>
                    <select
                        value={task.status}
                        onChange={(e) => handleStatusChange(e.target.value)}
                        className="input"
                    >
                        <option value="new">Новая</option>
                        <option value="in_progress">В работе</option>
                        <option value="on_review">На проверке</option>
                        <option value="completed">Завершена</option>
                        <option value="cancelled">Отменена</option>
                    </select>
                </div>

                <div>
                    <p className="text-sm text-gray-500 mb-1">Приоритет</p>
                    <span className={`
                  inline-block px-3 py-1 text-sm font-medium rounded-full
                  ${task.priority === 'urgent' ? 'bg-red-100 text-red-700' : ''}
                  ${task.priority === 'high' ? 'bg-orange-100 text-orange-700' : ''}
                  ${task.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' : ''}
                  ${task.priority === 'low' ? 'bg-gray-100 text-gray-700' : ''}
                `}>
                        {task.priority}
                    </span>
                </div>

                <div>
                    <p className="text-sm text-gray-500 mb-1">Срок выполнения</p>
                    <p className="flex items-center text-gray-900">
                        <FiClock className="w-4 h-4 mr-2" />
                        {format(new Date(task.dueDate), 'dd MMMM yyyy', { locale: ru })}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-gray-500 mb-1">Исполнитель</p>
                    <div className="flex items-center">
                        <img
                            src={`https://ui-avatars.com/api/?name=${task.assignedTo.firstName}+${task.assignedTo.lastName}&background=0ea5e9&color=fff&size=32`}
                            alt=""
                            className="w-8 h-8 rounded-full mr-2"
                        />
                        <span className="text-gray-900">
                            {task.assignedTo.firstName} {task.assignedTo.lastName}
                        </span>
                    </div>
                </div>

                <div>
                    <p className="text-sm text-gray-500 mb-1">Автор</p>
                    <div className="flex items-center">
                        <img
                            src={`https://ui-avatars.com/api/?name=${task.createdBy.firstName}+${task.createdBy.lastName}&background=0ea5e9&color=fff&size=32`}
                            alt=""
                            className="w-8 h-8 rounded-full mr-2"
                        />
                        <span className="text-gray-900">
                            {task.createdBy.firstName} {task.createdBy.lastName}
                        </span>
                    </div>
                </div>

                <div>
                    <p className="text-sm text-gray-500 mb-1">Создана</p>
                    <p className="text-gray-900">
                        {format(new Date(task.createdAt), 'dd MMMM yyyy HH:mm', { locale: ru })}
                    </p>
                </div>

                {task.completedAt && (
                    <div>
                        <p className="text-sm text-gray-500 mb-1">Завершена</p>
                        <p className="text-gray-900">
                            {format(new Date(task.completedAt), 'dd MMMM yyyy HH:mm', { locale: ru })}
                        </p>
                    </div>
                )}
            </div>
        </div>
        </div >
      </div >
    </motion.div >
  );
}