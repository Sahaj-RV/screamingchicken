//Mingo db password: 6rT6bTyE3E4P3Qdm
//mongodb+srv://sundaramishraa:6rT6bTyE3E4P3Qdm@clusterbhai.m1muyiy.mongodb.net/?appName=ClusterBhai

const express=require('express');
const mongoose=require('mongoose');
require('dotenv').config();
const Student=require('./models/student');
const app=express();
app.use(express.json());
const PORT=process.env.PORT;
const MONGO_URI=process.env.MONGO_URI;
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((err) => {
    console.error('Error connecting to MongoDB:', err);
  });




  //Route for creating a student
// app.post('/student',async(req,res)=>{
//     try{
//       const student = await Student.create(req.body);
//       res.status(201).json(student);
//     }
//     catch(err){
//         res.status(400).json({message:err.message});
//     }
// });

// app.get('/student/:id',async(req,res)=>{
//     try{
//         const student=await Student.findById(req.params.id);
//         res.json(student);
//     }
//     catch(err){
//         res.status(400).json({message:err.message});
//     }
// });
// app.put("/student/:id",async(req,res)=>{
//     try{
//         const student=await Student.findByIdAndUpdate(req.params.id,req.body,{new:true, runValidators:true});
//         res.json(student);
//     }
//     catch(err){
//         res.status(400).json({message:err.message});
//     }
// });
// app.delete("/student/:id",async(req,res)=>{
//     try{
//         const student=await Student.findByIdAndDelete(req.params.id);
//         res.json(student);
//     }
//     catch(err){
//         res.status(400).json({message:err.message});
//     }
// });
app.post('/books',async(req,res)=>{
    try{
        const book=await Book.create(req.body);
        res.status(201).json(book);
    }
    catch(err){
        res.status(400).json({message:err.message});
    }
});
app.get('/books',async(req,res)=>{
    try{
        const books=await Book.find();
        res.json(books);
    }
    catch(err){
        res.status(400).json({message:err.message});
    }
});

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});