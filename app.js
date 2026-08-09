require('dotenv').config();
const express=require('express');
const mongoose=require('mongoose');
const dayjs = require('dayjs')
const Task=require('./models/task');

const app=express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const dbURI = process.env.MONGODB_URI;
mongoose.connect(dbURI).then((result) =>{
    console.log('db connected')
}).catch((err) => console.log(err));

app.set('view engine', 'ejs')

app.get('/', async (req, res) => {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.render('index', { tasks });
});

// Placeholder route for the future "add task" form page.
app.get('/tasks/new', (req, res) => {
    res.render('new-task');
});

// Create a task. Test with curl/Postman, e.g.:
// curl -X POST http://localhost:3000/tasks -H "Content-Type: application/json" -d "{\"title\":\"Test\",\"description\":\"desc\",\"priority\":\"low\",\"completed\":false}"
app.post('/tasks', async (req, res) => {
    try {
        const task = await Task.create(req.body);
        res.status(201).json(task);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// List all tasks. Visit http://localhost:3000/tasks in a browser to verify persistence.
app.get('/tasks', async (req, res) => {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
});

// One-click manual test: visit http://localhost:3000/tasks/test-add to insert a sample task.
app.get('/tasks/test-add', async (req, res) => {
    try {
        const task = await Task.create({
            title: `Sample task ${dayjs().format('YYYY-MM-DD HH:mm')}`,
            description: 'Created via /tasks/test-add for manual testing',
            priority: 'low',
            completed: false,
            creationDate:`${dayjs().format('YYYY-MM-DD HH:mm')}`
        });
        res.json(task);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));