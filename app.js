const { body, validationResult } = require("express-validator");
const path = require('node:path');
const express = require('express');
const app = express();
const db = require('./db/queries');

const validateMessage = [
  body("user").trim()
    .notEmpty().withMessage("Name can not be empty.")
    .isLength({ max: 50 }).withMessage("Name must be under 50 characters."),
  body("text").trim()
    .notEmpty().withMessage("Message can not be empty.")
    .isLength({ max: 300 }).withMessage("Message must be under 300 characters."),
];


app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'ejs')

app.use(express.urlencoded({ extended: true }));


app.get('/',async (req,res)=>{
  const messages = await db.getAllMessages()
    res.render('index', { messages: messages });
})

app.get('/new', (req,res)=>{
    res.render('form')})

app.get('/messages/:id', async (req,res)=>{
    const { id }= req.params;
    const message= await db.getAllMessagesById(Number(id));
    res.render('message',{message:message})
})

app.post('/new', validateMessage, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).render('form', { errors: errors.array() });
  }
  const { user, text } = req.body;
  await db.insertMessages(text, user);
  res.redirect('/');
});

app.listen(3000,()=>{
    console.log('server running on port 3000')
})