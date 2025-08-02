import { Router, Request, Response } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';
import { AppDataSource } from '../../config/database';
import { Attachment } from './attachment.entity';
import { authMiddleware } from '../../middleware/auth';

const router = Router();
const attachmentRepository = AppDataSource.getRepository(Attachment);

// Configure multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = path.join(__dirname, '../../../uploads');
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueName = `${uuidv4()}${path.extname(file.originalname)}`;
        cb(null, uniqueName);
    }
});

const upload = multer({
    storage,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
    fileFilter: (req, file, cb) => {
        const allowedTypes = ['.pdf', '.doc', '.docx', '.xls', '.xlsx', '.png', '.jpg', '.jpeg'];
        const ext = path.extname(file.originalname).toLowerCase();
        if (allowedTypes.includes(ext)) {
            cb(null, true);
        } else {
            cb(new Error('Недопустимый тип файла'));
        }
    }
});

// Upload attachment
router.post('/:taskId', authMiddleware, upload.single('file'), async (req: Request, res: Response) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'Файл не загружен' });
        }

        const attachment = attachmentRepository.create({
            taskId: req.params.taskId,
            filename: req.file.filename,
            originalName: req.file.originalname,
            mimetype: req.file.mimetype,
            size: req.file.size,
            path: req.file.path
        });

        await attachmentRepository.save(attachment);

        res.status(201).json(attachment);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка при загрузке файла' });
    }
});

// Download attachment
router.get('/:id/download', authMiddleware, async (req: Request, res: Response) => {
    try {
        const attachment = await attachmentRepository.findOne({
            where: { id: req.params.id }
        });

        if (!attachment) {
            return res.status(404).json({ message: 'Файл не найден' });
        }

        res.download(attachment.path, attachment.originalName);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка при скачивании файла' });
    }
});

// Delete attachment
router.delete('/:id', authMiddleware, async (req: Request, res: Response) => {
    try {
        const attachment = await attachmentRepository.findOne({
            where: { id: req.params.id }
        });

        if (!attachment) {
            return res.status(404).json({ message: 'Файл не найден' });
        }

        // Delete file from filesystem
        if (fs.existsSync(attachment.path)) {
            fs.unlinkSync(attachment.path);
        }

        await attachmentRepository.delete(attachment.id);

        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: 'Ошибка при удалении файла' });
    }
});

export default router;