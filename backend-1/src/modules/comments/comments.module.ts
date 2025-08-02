import { Router } from 'express';

const commentsRouter = Router();

// Define routes for comments
commentsRouter.get('/', (req, res) => {
    res.send('Get all comments');
});

commentsRouter.post('/', (req, res) => {
    res.send('Create a new comment');
});

commentsRouter.get('/:id', (req, res) => {
    res.send(`Get comment with id ${req.params.id}`);
});

commentsRouter.put('/:id', (req, res) => {
    res.send(`Update comment with id ${req.params.id}`);
});

commentsRouter.delete('/:id', (req, res) => {
    res.send(`Delete comment with id ${req.params.id}`);
});

export default commentsRouter;