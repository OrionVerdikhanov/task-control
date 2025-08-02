import { Router, Request, Response } from 'express';
import { body, query, validationResult } from 'express-validator';
import { AppDataSource } from '../../config/database';
import { Task, TaskStatus, TaskPriority } from './task.entity';
import { authMiddleware } from '../../middleware/auth';
import { io } from '../../server';

const router = Router();
const taskRepository = AppDataSource.getRepository(Task);

// Get all tasks with filters
router.get('/', authMiddleware, async (req: Request, res: Response) => {
    try {
        const { status, priority, assignedTo, createdBy, search } = req.query;
        const queryBuilder = taskRepository.createQueryBuilder('task')
            .leftJoinAndSelect('task.assignedTo', 'assignedTo')
            .leftJoinAndSelect('task.createdBy', 'createdBy')
            .leftJoinAndSelect('task.comments', 'comments')
            .leftJoinAndSelect('task.attachments', 'attachments');

        if (status) {
            queryBuilder.andWhere('task.status = :status', { status });
        }
        if (priority) {
            queryBuilder.andWhere('task.priority = :priority', { priority });
        }
        if (assignedTo) {
            queryBuilder.andWhere('task.assignedToId = :assignedTo', { assignedTo });
        }
        if (createdBy) {
            queryBuilder.andWhere('task.createdById = :createdBy', { createdBy });
        }
        if (search) {
            queryBuilder.andWhere(
                '(task.title ILIKE :search OR task.description ILIKE :search)',
                { search: `%${search}%` }
            );
        }

        const tasks = await queryBuilder.orderBy('task.createdAt', 'DESC').getMany();
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка при получении задач' });
    }
});

// Get task by ID
router.get('/:id', authMiddleware, async (req: Request, res: Response) => {
    try {
        const task = await taskRepository.findOne({
            where: { id: req.params.id },
            relations: ['assignedTo', 'createdBy', 'comments', 'comments.author', 'attachments']
        });

        if (!task) {
            return res.status(404).json({ message: 'Задача не найдена' });
        }

        res.json(task);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка при получении задачи' });
    }
});

// Create task
router.post('/', authMiddleware, [
    body('title').trim().notEmpty(),
    body('description').trim().notEmpty(),
    body('assignedToId').isUUID(),
    body('priority').isIn(Object.values(TaskPriority)),
    body('dueDate').isISO8601()
], async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const { title, description, assignedToId, priority, dueDate } = req.body;
        const userId = (req as any).user.id;

        const task = taskRepository.create({
            title,
            description,
            assignedToId,
            createdById: userId,
            priority,
            dueDate: new Date(dueDate),
            status: TaskStatus.NEW
        });

        await taskRepository.save(task);

        const savedTask = await taskRepository.findOne({
            where: { id: task.id },
            relations: ['assignedTo', 'createdBy']
        });

        // Emit socket event
        io.emit('task:created', savedTask);

        res.status(201).json(savedTask);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка при создании задачи' });
    }
});

// Update task
router.put('/:id', authMiddleware, async (req: Request, res: Response) => {
    try {
        const task = await taskRepository.findOne({
            where: { id: req.params.id }
        });

        if (!task) {
            return res.status(404).json({ message: 'Задача не найдена' });
        }

        const { title, description, status, priority, dueDate, assignedToId } = req.body;

        if (title) task.title = title;
        if (description) task.description = description;
        if (status) {
            task.status = status;
            if (status === TaskStatus.COMPLETED) {
                task.completedAt = new Date();
            }
        }
        if (priority) task.priority = priority;
        if (dueDate) task.dueDate = new Date(dueDate);
        if (assignedToId) task.assignedToId = assignedToId;

        await taskRepository.save(task);

        const updatedTask = await taskRepository.findOne({
            where: { id: task.id },
            relations: ['assignedTo', 'createdBy']
        });

        // Emit socket event
        io.emit('task:updated', updatedTask);

        res.json(updatedTask);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка при обновлении задачи' });
    }
});

// Delete task
router.delete('/:id', authMiddleware, async (req: Request, res: Response) => {
    try {
        const result = await taskRepository.delete(req.params.id);

        if (result.affected === 0) {
            return res.status(404).json({ message: 'Задача не найдена' });
        }

        // Emit socket event
        io.emit('task:deleted', req.params.id);

        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: 'Ошибка при удалении задачи' });
    }
});

export default router;