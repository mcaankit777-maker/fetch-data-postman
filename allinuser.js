
import express from 'express';

const app=express();

app.use(express.json());

let users=[
    { id: 1, name: "Alice", email: "alice@example.com" }
];  

// get users

app.get("/users",(req,res)=>{
   res.json(users);
});

// get users by id

app.get("/users/:id",(req,res)=>{
    const id=parseInt(req.params.id);
    const user=users.find(u=>u.id===id);

    if(!user){
        return res.status(404).json({message:'User not found'});
    }
    res.json(user);
})

// post users by 

app.post("/users", (req, res) => {
    const newUser = { id: users.length + 1, ...req.body };
    newUser.id = Number(newUser.id); // force numeric ID
    users.push(newUser);
    res.status(201).json(newUser);
});


// put users by id

app.put("/users/:id",(req,res)=>{
    const id=parseInt(req.params.id);
    let user=users.find(u=>u.id===id);

    if(!user) return res.status(404).json({message:'User not found'});

    user.name=req.body.name || user.name;
    user.email=req.body.email || user.email;

    res.json(user);
})


// delete user by id

app.delete("/users/:id",(req,res)=>{
    const id=parseInt(req.params.id);
    users=users.filter(u=>u.id !==id);
    res.json({message:'User Deleted'});
});

app.listen(8686,()=>{
    console.log('Server running at http://localhost:8686');
});

