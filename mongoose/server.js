
const express= require("express");
const mongoose= require("mongoose");
const User= require("./models/User.js")  //importing user schema

const app=express();
app.use(express.json());


//database connection
mongoose.connect("mongodb://localhost:27017/")
.then(()=>{
    console.log("database connected")
}).catch((err)=>{
    console.log(err)
});


//create user
app.post("/users",async(req,res)=>{
    try{
        const user=await User.create(req.body);
        res.json(user);
    }catch(err){                                      //to run make req.body in postman with name age email
        res.status(400).json({error:err.message})
    }
});


//find user
app.get("/users",async(req,res)=>{
    // const user=await User.find();
    const user=await User.find().sort({ age: 1 });   //to show the result in order of age
    res.json(user);
} )


//find user by id
app.get("/users/:id",async(req,res)=>{
    const user=await User.findById(req.params.id);
    res.json(user);
} )


//update user
app.put("/users/:id",async(req,res)=>{
    const updated=await User.findByIdAndUpdate(
        req.params.id,   // 1. Which user to update
        req.body,        // 2. What data to update with
        {new:true}       // 3. Return the updated document
    );
    res.json(updated);   // 4. Send updated data back to client
})


//delete user
app.delete("/users/:id",async(req,res)=>{
    await User.findByIdAndDelete(req.params.id);
    res.json({message:"User deleted"});
})


app.listen(3000,()=>{
    console.log("server is running at port:http://localhost:3000");  
})

