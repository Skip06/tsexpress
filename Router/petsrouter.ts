import express from "express"
import type{Router} from "express"
import {getPets, getPetsById} from "../controllers/pets.controllers.ts"

export const petRouter:Router = express.Router()
import {validateNumericId} from "../middlewares/pets.middleware.ts"



petRouter.get("/", getPets)
petRouter.get("/:id", getPetsById)







//there are 3 types middleware => builtin (express.static()) and 3rd party (cors()) and custom (Khudka(req, res, next))
  