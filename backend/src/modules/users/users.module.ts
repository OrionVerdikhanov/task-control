import { Router, Request, Response } from 'express';
import { AppDataSource } from '../../config/database';
import { User } from './user.entity';
import { authMiddleware } from '../../middleware/auth';

const router = Router();
const userRepository = AppDataSource.getRepository(User);

// Get all users
router.get('/', authMiddleware, async (req: Request, res: Response) => {
    try {
        const users = await userRepository.find({
            where: { isActive: true },
            select: ['id', 'email', 'firstName', 'lastName', 'role', 'position', 'department']
        });

        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка при получении пользователей' });
    }
});

// Get current user
router.get('/me', authMiddleware, async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const user = await userRepository.findOne({
            where: { id: userId },
            select: ['id', 'email', 'firstName', 'lastName', 'role', 'position', 'department', 'avatar']
        });

        if (!user) {
            return res.status(404).json({ message: 'Пользователь не найден' });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка при получении профиля' });
    }
});

// Update user profile
router.put('/me', authMiddleware, async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { firstName, lastName, position, department } = req.body;

        await userRepository.update(userId, {
            firstName,
            lastName,
            position,
            department
        });

        const updatedUser = await userRepository.findOne({
            where: { id: userId },
            select: ['id', 'email', 'firstName', 'lastName', 'role', 'position', 'department']
        });

        res.json(updatedUser);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка при обновлении профиля' });
    }
});

export default router;