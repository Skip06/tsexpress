import express, { type Request, type Response } from "express";
import { pets } from "./data/pets.ts";
import type {Pet} from "./data/pets.ts"
import cors from "cors";

const app = express();
const port = 3000;
app.use(cors());
app.use(express.json());

app.get("/", (req: Request, res: Response<Pet[]>) => {
  res.json(pets);
});

app.get("/:id",(req: Request<{id:string}>, res: Response)=> {
  const { id }= req.params   //if u dont write {} then in id it will store the whole object of param coming
  const pet = pets.find(i => i.id.toString() === id)
  if(!pet){
   res.send("not found")
  }
  res.json(pet)
})


app.use((req: Request, res: Response):void => {  //write this after all endpoints otherwise they will use this middleware .
    res.status(404).json({error:"endpoint not found"});  //dont use send here because it will send/ return the response and the chaining of .json will be crashed.
})
app.listen(port, (): void => {
  console.log(`Server is runnin on port ${port}`);
});