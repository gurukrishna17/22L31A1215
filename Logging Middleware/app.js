import express from 'express';
import Logg from './login.js';

const app=express();
app.use(express.json());

app.use(async(req,res,next)=>{
    await Logg("backend","info","middleware",'Incoming request: ${req.method} ${req.url}');
    next();
});

app.get("/",async(req,res)=>{
    await Logg("backend","debug","controller","Root route accessed");
    res.send("Hi , Logging Middleware");
});

app.use(async(err,req,res,next)=>{
    await Logg("backend","error","handler",err.message);
    res.status(500).send("Internal Server Error");
});

app.listen(3000,()=> console.log("Server running on http://localhost:3000"));
