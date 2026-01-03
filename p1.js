const mysql = require('mysql2')
const express = require('express')
const cors = require('cors')
const app = express();

app.use(cors({
    origin:"http://localhost:5176",
    methods:["GET","POST"],
    credentials:"true"
}))
app.use(express.json())

const db = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"root",
    database:"student"
})



app.get("/mayuri",(req,res)=>{
    const query = "select * from student"
    db.query(query,(err,result)=>{
        if (err) {
            console.log("errrr");
        }else{
            res.send(result)
        }
    })
   
})

app.post("/addName",(req,res)=>{
    const query = "insert into student (name) values(?)"
    db.query(query,[req.body.name],(err,result)=>{
        res.json({
            "msg":"data added succeessfullyyy"
        })
    })
   
})


app.listen(3000,()=>{
    console.log("server startedddd");
})