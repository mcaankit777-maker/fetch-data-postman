
import express from 'express';


const app=express();

const users= [
    {id:1,name:'Ankit Dabra',email:'ankitdabra@gmail.com'},
    {id:2,name:'Karry Dabra',email:'karrydabra@gmail.com'},
    {id:3,name:'Rahul Goel',email:'rahulgoel@gmail.com'}
];

app.get("/users/:id",(req,res)=>{
    const userId=parseInt(req.params.id,10);
    const user=users.find(u=>u.id===userId);

    if(user){
        res.send(`<h1 style="text-align:center;color:blue;"> { id : ${user.id} , name : ${user.name} , email : ${user.email} } </h1>`);
    }
    else{
        res.status('404').send({message:'User not found'});
    }
});

app.listen(9090,()=>{
    console.log('Server running at http://localhost:9090');
});


