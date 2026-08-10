require('dotenv').config();
const path=require('path');
const express=require('express');
const mongoose=require('mongoose');
const dayjs = require('dayjs')
const Task=require('./models/task');

const app=express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const dbURI = process.env.MONGODB_URI;
mongoose.connect(dbURI).then((result) =>{
    console.log('db connected');
}).catch((err) => console.log(err));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.get('/', (req, res)=>{
    res.redirect('/tasks');
});

app.get('/tasks', async (req, res) => {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.render('index', { tasks });
});


// Placeholder route for the future "add task" form page.
app.get('/new-task', (req, res) => {
    res.render('new-task');
});

app.post('/tasks', async (req, res) => {
    try {
        const { title, priority, date } = req.body;
        await Task.create({
            title,
            priority,
            completed: false,
            dueDate: date,
            creationDate: dayjs().format('YYYY-MM-DD HH:mm')
        });
        res.redirect('/tasks');
    } catch (err) {
        res.status(400).send(err.message);
    }
});

app.delete('/tasks/:id', async (req, res) => {
    try {
        await Task.findByIdAndDelete(req.params.id);
        res.status(204).end();
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});


app.listen(3000, () => console.log('Server running on http://localhost:3000'));

app.use((req,res)=>{
    res.status(404).render('404',{title : '404'})
});