import React,{useEffect, useState} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Update =() =>{
  const[username3,setusername3]=useState("")
  const[password3,setpassword3]=useState("")
  const[email3,setemail3]=useState("")
  const[thi3,setthi3]=useState(false)

  const navi=useNavigate()
  const id=localStorage.getItem("id")
  useEffect( () =>{
    const name4=localStorage.getItem("name")
    const password4=localStorage.getItem("password3")
    const email4=localStorage.getItem("email3")
    const thi4=localStorage.getItem("thi2")

    setusername3(name4 ||"")
    setpassword3(password4 ||"")
    setemail3(email4 ||"")
    setthi3(thi4 ==="true")
  },[])




  const handleUpdate=async(e) =>{


    e.preventDefault()
    axios.put(`https://6b07ae3e58419b87a4388347.mockapi.io/pro3/${id}`,
      {
        name:username3,
        password3:password3,
        email3:email3,
        thi2:thi3
      }
    )

    alert("create successfully")
    setusername3("")
    setemail3("")
    setpassword3("")
    setthi3(false)

    navi("/about")
}

  return(
    <div>
      <form onSubmit={handleUpdate}>
        <input 
        placeholder='enter ur name'
        value={username3}
        onChange={(k) => setusername3(k.target.value)}/>

        <br />

        <input type="email" 
        placeholder='enter email'
        value={email3}
        onChange={(h) => setemail3(h.target.value)} />

        <br />


        <input type="password"
        placeholder='enter password'
        value={password3}
        onChange={(e)=> setpassword3(e.target.value)} />

        <br />

        <h3> I CONCERNED THIS </h3>

        <br />

        <input  type="checkbox"
        checked={thi3}
        onChange={()=>setthi3(!thi3)}/ >

        <br />

        <button type='submit'>save</button>
        
        
      </form>


    </div>
  )


}


export default Update