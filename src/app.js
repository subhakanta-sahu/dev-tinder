const express = require("express");


const app= express();


app.use((req,res)=>{
    res.send("hello from the mac");
})

app.listen(3000,()=>{

    console.log("sucessfully connected")
});