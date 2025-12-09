console.log("Hello via Bun");
const express = require("express");
const app = express();
const port = 3000;

type Pet = {
    name : string 
    species : string 
    adopted : boolean
    age : number
}


const pets : Pet[] = [{
    name : "Max",
    species : "Dog", 
    adopted : true,
    age: 4
},
{
    name : "Bella",
    species : "Cat", 
    adopted : false,
    age: 2
}]



app.get("/", (req, res)=>{
   res.json(pets)
})





app.listen(port, (): void=>{
    console.log(`Server is runnin on port ${port}`);
});

