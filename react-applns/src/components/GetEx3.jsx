import axios from "axios";
import { useRef,useState } from "react";

const GetEx3 = ()=>{
    const ref1 = useRef(1);
    const [users,setUsers] = useState({});
  const get_users = async ()=>{
       const {data} = await axios.get (`https://jsonplaceholder.typicode.com/users/${ref1.current.value}`);
       console.log(data);
       setUsers(data);

  }

    const fetch_users = ()=>{
       get_users();
    }
    return(
        <>
         <input type="number" ref={ref1} placeholder="enter userid" /> 
         <button onClick={fetch_users}>Fetch</button>
       <b> {users.id} </b>  <br/><br/>
       <b>{users.name}</b>  <br/><br/>
       <b> {users.username} </b>  <br/><br/>
       <b>{users.phone}</b>  <br/><br/>
       <b>{users.address}</b>  <br/><br/>


 

        </>
    )

}
export default GetEx3;