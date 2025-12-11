import express, { type Request, type Response } from "express";
// import { pets } from "./data/pets.ts";
// import type {Pet} from "./data/pets.ts"
import cors from "cors";
import { petRouter } from "./Router/petsrouter.ts";

const app = express();
const port = 3000;

app.use("/pets", petRouter)
app.use(cors());
app.use(express.json());








app.use((req: Request, res: Response):void => {  //write this after all endpoints otherwise they will use this middleware .
    res.status(404).json({error:"endpoint not found"});  //dont use send here because it will send/ return the response and the chaining of .json will be crashed.
})
app.listen(port, (): void => {
  console.log(`Server is runnin on port ${port}`);
});