
import express from 'express';

const app=express();

const users=[
    {id:1,name:'Ankit',email:'ankit@gmail.com',age:37},
    {id:2,name:'Karry',email:'karry2gmail.com',age:33},
    {id:3,name:'Mony',email:'mony@gmail.com',age:34},
    {id:4,name:'Vikalp',email:'vikalp@gmail.com',age:36}
];


app.get("/users",(req,res)=>{
    res.json(users);
})

app.get("/users/search",(req,res)=>{
    const {name} =req.query;
    const results = users.filter(users=>users.name.toLowerCase()===name.toLowerCase());
    res.json(results);
});


app.get("/users/adults",(req,res)=>{
    const adults=users.filter(user=>user.age>=35);
    res.json(adults);
});


app.get("/users/emails",(req,res)=>{
    const emails=users.map(user=>user.email);
    res.json(emails);
});


app.listen(5858,()=>{
    console.log("Server running at http://localhost:5858");
});

