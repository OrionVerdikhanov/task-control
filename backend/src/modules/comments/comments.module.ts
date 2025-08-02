import { Router, Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import { AppDataSource } from '../../config/database';
import { Comment } from './comment.entity';
import { authMiddleware } from '../../middleware/auth';
import { io } from '../../server';

const router = Router();
const commentRepository = AppDataSource.getRepository(Comment);

// Get comments for task
router.get('/task/:taskId', authMiddleware, async (req: Request, res: Response) => {
    try {
        const comments = await commentRepository.find({
            where: { taskId: req.params.taskId },
            relations: ['author'],
            order: { createdAt: 'ASC' }
        });

        res.json(comments);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка при получении комментариев' });
    }
});

// Create comment
router.post('/', authMiddleware, [
    body('taskId').isUUID(),
    body('content').trim().notEmpty()
], async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const { taskId, content } = req.body;
        const userId = (req as any).user.id;

        const comment = commentRepository.create({
            taskId,
            content,
            authorId: userId
        });

        await commentRepository.save(comment);

        const savedComment = await commentRepository.findOne({
            where: { id: comment.id },
            relations: ['author']
        });

        // Emit socket event
        io.emit('comment:created', savedComment);

        res.status(201).json(savedComment);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка при создании комментария' });
    }
});

export default router;