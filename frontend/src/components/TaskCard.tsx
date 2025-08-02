import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Task } from '@/types';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import { FiClock, FiPaperclip, FiMessageCircle } from 'react-icons/fi';

interface TaskCardProps {
    task: Task;
}

export default function TaskCard({ task }: TaskCardProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: task.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    const priorityColors = {
        urgent: 'border-red-500 bg-red-50',
        high: 'border-orange-500 bg-orange-50',
        medium: 'border-yellow-500 bg-yellow-50',
        low: 'border-gray-300 bg-gray-50',
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className={`
        card p-4 cursor-move hover:shadow-md transition-shadow
        ${isDragging ? 'opacity-50' : ''}
        border-l-4 ${priorityColors[task.priority]}
      `}
            {...attributes}
            {...listeners}
        >
            <Link to={`/tasks/${task.id}`} className="block" onClick={(e) => e.stopPropagation()}>
                <h4 className="font-medium text-gray-900 mb-2 line-clamp-2">{task.title}</h4>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                    <span className="flex items-center">
                        <FiClock className="w-4 h-4 mr-1" />
                        {format(new Date(task.dueDate), 'dd MMM', { locale: ru })}
                    </span>
                    <span className="text-xs font-medium uppercase text-gray-600">
                        {task.priority}
                    </span>
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 text-gray-400">
                        {task.attachments.length > 0 && (
                            <span className="flex items-center">
                                <FiPaperclip className="w-4 h-4" />
                                <span className="ml-1 text-xs">{task.attachments.length}</span>
                            </span>
                        )}
                        {task.comments.length > 0 && (
                            <span className="flex items-center">
                                <FiMessageCircle className="w-4 h-4" />
                                <span className="ml-1 text-xs">{task.comments.length}</span>
                            </span>
                        )}
                    </div>

                    <div className="flex items-center">
                        <img
                            src={`https://ui-avatars.com/api/?name=${task.assignedTo.firstName}+${task.assignedTo.lastName}&background=0ea5e9&color=fff&size=32`}
                            alt={`${task.assignedTo.firstName} ${task.assignedTo.lastName}`}
                            className="w-8 h-8 rounded-full"
                            title={`${task.assignedTo.firstName} ${task.assignedTo.lastName}`}
                        />
                    </div>
                </div>
            </Link>
        </div>
    );
}