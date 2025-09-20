import axios from "axios"
import { useState,useEffect } from "react"

const Api2 = () => {
  const [user,setUser] = useState([])
  useEffect(()=>{
    const fetchUser = async()=>{
      try {
        const res = await axios.get('https://jsonplaceholder.typicode.com/users');
      console.log(res.data);
      setUser(res.data)
      } catch (error) {
        console.error(error)
      }
    }
    fetchUser()
  },[])
  return (
    <div className="text-center">
      <h1 className="mt-[10px] text-2xl">THIS IS API 2 'EMAIL'</h1>
      <ul className="mt-[50px]">
        {
          user.map((u)=>(
            <li key={u.id}>{u.email}</li>
          ))
        }
      </ul>
    </div>
  )
}

export default Api2