import React,{useState} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Create =() =>{
  const[username,setusername]=useState("")
  const[password2,setpassword2]=useState("")
  const[email2,setemail2]=useState("")
  const[thi,setthi]=useState(false)

  const navi=useNavigate()

  const handleCreate=async(e) =>{


    e.preventDefault()
    axios.post("https://6b07ae3e58419b87a4388347.mockapi.io/pro3",
      {
        name:username,
        password3:password2,
        email3:email2,
        thi2:thi
      }
    )

    alert("create successfully")
    setusername("")
    setemail2("")
    setpassword2("")
    setthi(false)

    navi("/about")
}

  return(
    <div>
      <form onSubmit={handleCreate}>
        <input 
        placeholder='enter ur name'
        value={username}
        onChange={(k) => setusername(k.target.value)}/>

        <br />

        <input type="email" 
        placeholder='enter email'
        value={email2}
        onChange={(h) => setemail2(h.target.value)} />

        <br />


        <input type="password"
        placeholder='enter password'
        value={password2}
        onChange={(e)=> setpassword2(e.target.value)} />

        <br />

        <h3> I CONCERNED THIS </h3>

        <br />

        <input  type="checkbox"
        checked={thi}
        onChange={()=>setthi(!thi)}/ >

        <br />

        <button type='submit'>save</button>
        
        
      </form>


    </div>
  )


}


export default Create