const express = require('express');
const bodyParser = require("body-parser");
const app = express();

const PORT = 8800;

app.set('view engine', 'ejs');
app.use(express.static("public"));

app.use(bodyParser.urlencoded({ extended: true }))


let task = [];

app.get('/', (req, res) => {
    res.render('index', { task });
});

app.post('/add', (req, res) => {
    const newTask = req.body.task;

    if (newTask.trim() != "") {
        task.push(newTask);
    }
    res.redirect('/');
})

app.post('/delete', (req, res) => {
    const taskIdx = req.body.index;
    task.splice(taskIdx,1);
    
    res.redirect('/');
})


app.listen(PORT, (err) => {
    console.log('server is runnng...');
    console.log('http://localhost:8800')
})