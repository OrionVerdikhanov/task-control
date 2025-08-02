import { Router } from 'express';
import multer from 'multer';

const router = Router();
const upload = multer({ dest: 'uploads/' });

// Upload an attachment
router.post('/upload', upload.single('file'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded' });
    }
    res.status(200).json({ message: 'File uploaded successfully', file: req.file });
});

// Get all attachments (placeholder)
router.get('/', (req, res) => {
    res.status(200).json({ message: 'List of attachments' });
});

// Delete an attachment (placeholder)
router.delete('/:id', (req, res) => {
    res.status(200).json({ message: `Attachment with id ${req.params.id} deleted` });
});

export default router;