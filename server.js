// const http = require('http');

// const server=http.createServer((req, res) => {
//     if (req.method=='GET' && req.url==='/'){
//         res.writeHead(200, {'Content-Type': 'application/json'});
//         res.end(JSON.stringify({message: 'Hello, World!'}));
//     }
//     else if (req.method=='GET' && req.url==='/about'){
//         res.writeHead(200, {'Content-Type': 'application/json'});
//         res.end(JSON.stringify({message: 'About'}));
//     }
//     else{
//         res.writeHead(404, {'Content-Type': 'application/json'});
//         res.end(JSON.stringify({error: 'Not Found'}));
//     }
// });
// server.listen(3000,()=>{
//     console.log('Server is running http://localhost:3000');
// })
require('dotenv').config();
const express =require('express');
const fs=require('fs');
const app=express();
app.use(express.json());
const productsRouter=require('./routes/products');
// const blogsRouter=require('./routes/blogs');
// const studentsRouter=require('./routes/students');
const cartRouter=require('./routes/cart');
const authRouter=require('./routes/auth');
const ordersRouter=require('./routes/orders');
const cors = require('cors');
const connectDB=require('./config/db');
connectDB();

app.use(cors());

app.use((req,res,next)=>{
    console.log(`${req.method} ${req.url}`);
    next();
});

app.get("/",(req,res)=>{
    res.json({message: 'Hello, Json!'});       
})
app.get("/about",(req,res)=>{
    res.json({message: 'About Json!'});
})
// app.all('*',(req,res)=>{
//     res.status(404).json({error: 'Not Found'}); 
// })


app.use('/products',productsRouter);
// app.use('/blogs',blogsRouter);
app.use('/cart',cartRouter);
app.use('/auth',authRouter);
app.use('/orders',ordersRouter);
// app.use('/students',studentsRouter);

app.listen(3000,()=>{
    console.log('Server is running http://localhost:3000');
})      


