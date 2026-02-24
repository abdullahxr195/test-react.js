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

const savenewStudent={
    name ,age
}

setStudents([...students,savenewStudent])
setName("")
setAge("")

}



    return (
        <div>
            
        <form onSubmit={addStudent}>
            <input type="text" placeholder="name" value={name} onChange={(e)=>setName(e.target.value)}/>

            <input type="text" placeholder="age" value={age} onChange={(e)=>setAge(e.target.value)}/>

            <button type="submit">Add Student</button>

        </form>


        <table border="2">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Age</th>
                </tr>
            </thead>
            <tbody>
                {
                students.map((s,index) => (
                    <tr key={index}>
                        <td>{s.name}</td>
                        <td>{s.age}</td>
                    </tr>
                ))
                }
            </tbody>
        </table>

            
        </div>
    )
}