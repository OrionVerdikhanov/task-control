import { Router } from 'express';

const usersRouter = Router();

// Define routes for user-related operations
usersRouter.get('/', (req, res) => {
    res.send('Get all users');
});

usersRouter.post('/', (req, res) => {
    res.send('Create a new user');
});

usersRouter.get('/:id', (req, res) => {
    res.send(`Get user with ID: ${req.params.id}`);
});

usersRouter.put('/:id', (req, res) => {
    res.send(`Update user with ID: ${req.params.id}`);
});

usersRouter.delete('/:id', (req, res) => {
    res.send(`Delete user with ID: ${req.params.id}`);
});

export default usersRouter;