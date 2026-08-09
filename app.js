require('dotenv').config();
const express=require('express');
const mongoose=require('mongoose');

const app=express();

const dbURI = process.env.MONGODB_URI;
mongoose.connect(dbURI).then((result) =>{
    console.log('db connected')
}).catch((err) => console.log(err));

app.set('view engine', 'ejs')
app.listen(3000);

app.get('/', (req,res) =>{
    res.render('index');
});