const mongoose = require('mongoose');
const Schema=mongoose.Schema;

const taskSchema = new Schema({
    title:{
        type:String,
        required: true
    },
    description:{
        type:String,
        required:true
    },
    priority:{
        type:String,
        required:true
    },
    completed:{
        type:Boolean,
        required:true
    },
    dueDate:{
        type:String,
        required:false
    },
    creationDate:{
        type:String,
        required:true
    }
},{timestamps:true});

const Task=mongoose.model('Task', taskSchema);
module.exports=Task;