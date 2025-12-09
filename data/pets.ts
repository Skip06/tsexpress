export type Pet = {
    id : number
    name : string 
    species : string 
    adopted : boolean
    age : number
}


export const pets : Pet[] = [{
    id : 1,
    name : "Max",
    species : "Dog", 
    adopted : true,
    age: 3
},
{
    id : 2,
    name : "Bella",
    species : "Cat", 
    adopted : false,
    age: 1
}];