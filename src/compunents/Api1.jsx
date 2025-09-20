import axios from "axios"
import { useState,useEffect } from "react"

const Api1 = () => {
    const [user,setUser] = useState([]);
    useEffect(()=>{
      const fetchUser = async ()=>{
       try {
         const res = await axios.get('https://jsonplaceholder.typicode.com/users');
         console.log(res.data)
         setUser(res.data)
       } catch (error) {
        console.error(error)
       }
      }
      fetchUser()
    },[])


  return (
    <div className="text-center">
      <h1 className="text-2xl mt-[10px]">THIS IS API 1 'NAMES'</h1>
      <ul className="mt-[50px]">
        {
          user.map((u)=>(
            <li key={u.id}>
              {u.name}
            </li>
          ))
        }
      </ul>
    </div>
  )
}

export default Api1