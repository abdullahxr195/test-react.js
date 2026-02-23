import React from "react"
import { useState } from "react"

export default function Page1() {
const[students,setStudents]=useState([])
const [name,setName]=useState("")
const [age,setAge]=useState("")
console.log(name)
console.log(age)

const addStudent=(e)=>{
    e.preventDefault()

const newStudent={
    name ,age
}

setStudents([...students,newStudent])
setName("")
setAge("")

}






    return (
        <div>
            




            
        </div>
    )
}