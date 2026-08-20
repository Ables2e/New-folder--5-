const path = require('node:path');
const express = require('express');
const app = express();

app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'ejs')

app.use(express.urlencoded({ extended: true }));

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];


app.get('/',(req,res)=>{
    res.render('index', { messages: messages });
})

app.get('/new', (req,res)=>{
    res.render('form')})

app.get('/messages/:id', (req,res)=>{
    const { id }= req.params;
    const message= messages[id];
    res.render('message',{message:message})
})

app.post('/new',(req,res)=>{
   const user= req.body.user
   const text= req.body.text
messages.push({text: text , user: user ,added: new Date()})
res.redirect('/');

})

app.listen(3000,()=>{
    console.log('server running on port 3000')
})