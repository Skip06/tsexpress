import express from "express"
import type {Request, Response} from "express"
import type {Pet} from "../data/pets.ts"
import {pets} from "../data/pets.ts"
import {petRouter} from "../Router/petsrouter.ts"
  
type petQueryParams = {   // so that we dont have to write every query params
    species?:string,
    adopted?:'true' | 'false'
}

export const getPets = (req:Request<{},unknown,{},petQueryParams>,res:Response) => {
    const {species, adopted} = req.query
    let filteredPets : Pet[] = pets
    if(species){
          filteredPets = filteredPets.filter((pet:Pet):boolean => 
            pet.species.toLowerCase() === species.toLowerCase()      //if Req type is not specified then ts thows error
          )
    }
    if(adopted){
      filteredPets = filteredPets.filter((pet:Pet):boolean =>
        pet.adopted === JSON.parse(adopted)   // As it was comparing boolean to string 
      )
    }
    res.json(filteredPets)
}

  
export const getPetsById = (req: Request<{id:string}>, res: Response)=> {
    const { id }= req.params   //if u dont write {} then in id it will store the whole object of param coming
    const pet = pets.find(i => i.id.toString() === id)
    if(!pet){
     res.send("not found")
    }
    res.json(pet)
}