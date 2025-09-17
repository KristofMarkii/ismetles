import express from "express";

const PORT = 3000;
const app = express();

app.use(express.json());

let users = [ // 'let' helyett 'const' - hogy módosítható legyen a DELETE-nél
    {id:1, name:"Alex", age:19},
    {id:2, name:"Bob", age:20},
    {id:3, name:"Cedric", age:21},
    {id:4, name:"Dave", age:22},
]

// GET all users
app.get('/users', (req, res)=>{
    res.json(users);  
});

// GET user by ID
app.get('/users/:id', (req, res)=>{  
    const id = parseInt(req.params.id);  
    const user = users.find(user => user.id === id);  

    if (!user){
        return res.status(404).json({message:"User not found"});
    }
    
    res.json(user);  
});

// POST - Create new user
app.post("/users", (req, res)=> {
    const {name, age} = req.body;
    
    if(!name || !age){
        return res.status(400).json({message:'Name and age are required'}); // Javított hibaüzenet
    }
    
    // Javított ID generálás
    const id = users.length ? users[users.length - 1].id + 1 : 1;
    const user = {id, name, age: parseInt(age)}; // age is parsed to number
    users.push(user); // users.push helyett user.push
    res.status(201).json(user);
});

// PUT - Update user
app.put("/users/:id", (req, res) => {
    const { id } = req.params;
    const { name, age } = req.body;
    
    if (!name || !age) {
        return res.status(400).json({ message: 'Name and age are required' });
    }
    
    const userIndex = users.findIndex(user => user.id == id);
    
    if (userIndex === -1) {
        return res.status(404).json({ message: 'User not found' });
    }
    
    users[userIndex] = { 
        id: parseInt(id), 
        name, 
        age: parseInt(age) 
    };
    
    res.status(200).json(users[userIndex]);
});

// DELETE - Remove user
app.delete("/users/:id", (req, res)=>{
    const id = +req.params.id;
    const initialLength = users.length;
    users = users.filter(user => user.id !== id); 
    
    if (users.length === initialLength) {
        return res.status(404).json({message: "User not found"});
    }
    
    res.status(200).json({message:"User deleted successfully"}); // Javított szintaxis
});

app.listen(PORT, () => {
  console.log(`Server runs on http://localhost:${PORT}`);
});