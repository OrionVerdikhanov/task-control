import { Router } from 'express';

const tasksRouter = Router();

// Define routes for tasks
tasksRouter.get('/', (req, res) => {
    res.send('Get all tasks');
});

tasksRouter.post('/', (req, res) => {
    res.send('Create a new task');
});

tasksRouter.get('/:id', (req, res) => {
    res.send(`Get task with id ${req.params.id}`);
});

tasksRouter.put('/:id', (req, res) => {
    res.send(`Update task with id ${req.params.id}`);
});

tasksRouter.delete('/:id', (req, res) => {
    res.send(`Delete task with id ${req.params.id}`);
});

export default tasksRouter;