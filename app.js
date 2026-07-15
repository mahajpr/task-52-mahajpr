const mongoose = require("mongoose");

const express = require("express");

const Student = require("./student");

const cors = require("cors");

const PORT = 3000;

const app = express();

app.use(cors());

app.use(express.json());

mongoose

.connect("mongodb://127.0.0.1:27017/student_registration_api")

.then(()=>{
    console.log("Mongodb is connected");
})

.catch((err)=>{
    console.log(err);
})


app.post("/students" ,async (request , response)=>{
try
    {
        const student = new Student({
            name : request.body.name,
            email : request.body.email,
            department : request.body.department
        });

        await student.save();

        response.status(200).json({
            message:"Student Added Successfully",
            data:student
        });
    }

    catch(err){
        response.status(500).json({
            message:err.message
        });
    }

});


app.listen(PORT , ()=>{
    console.log(`server is running on http://localhost:${PORT}`);
});


