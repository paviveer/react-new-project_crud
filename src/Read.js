import React,{useEffect, useState} from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

const Read=() =>{
  const[my,setmy]=useState([])
  const navi=useNavigate()
  const handleRead= async () =>{
    const total= await axios.get("https://6b07ae3e58419b87a4388347.mockapi.io/pro3")
    setmy(total.data)
  }

  useEffect( ()=>{
    handleRead()},[])

  const handleDelete= async (i) =>{
    console.log(i)
    await axios.delete(`https://6b07ae3e58419b87a4388347.mockapi.io/pro3/${i}`)
    alert("delete data")
    handleRead()
  }

  const handleUpdate =(k) => {
    localStorage.setItem("id",k.id)
    localStorage.setItem("name",k.name)
    localStorage.setItem("password3",k.password3)
    localStorage.setItem("email3",k.email3)
    localStorage.setItem("thi2",k.thi2)
    navi("/update")
  }

  return(


    <div>
      
        {my.map((k,index)=>{
          return(
      <div key={k.id}>
      <h3>{k.name}</h3>
      <h3>{k.password3}</h3>
      <h3>{k.email3}</h3>
      <h4>{k.thi2?"yes":"no"}</h4>

      <button onClick={()=>handleDelete(k.id)}>delete</button>

      <br />
      <button onClick={ () =>handleUpdate(k)}>Update</button>

      <hr />

            </div>
          )
        })
      }   

    </div>
  )
}




export default Read