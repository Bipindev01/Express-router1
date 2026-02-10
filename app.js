const express = require('express')
const path = require('path')
const port = 3000

const app = express()

//Middleware to read form data
app.use(express.urlencoded({extended:true}))

app.get('/', (req,res)=>{
    res.send('Welcome to the server');
})

app.get('/users', (req,res)=>{
    res.send('User response');
})

//specific user - retrive
app.get('/users/:id', (req,res)=>{
    const userID = req.params.id
    console.log(userID);
    res.send(`User response for ${userID}`);
})

app.post('/users', (req,res)=>{
    res.send('User created');
})

app.patch('/users', (req,res)=>{
    res.send('User updated');
})

app.delete('/users', (req,res)=>{
    res.send('User deleted');
})

//form handling

app.get('/form', (req,res)=>{
    res.sendFile(path.join(__dirname,"public","login.html"))
})

app.post('/submit', (req,res)=>{
    res.send(`Form submitted  ${req.body.username}`);
})



app.listen(port, ()=>{
    console.log(`Server is running on port ${port}`);
})