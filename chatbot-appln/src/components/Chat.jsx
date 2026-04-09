import { useRef,useState } from "react";
import axios from "axios";
const Chat = ()=>{
    const ref1 = useRef(null);
    const [res,setRes] = useState({});

    const chat = async () =>{
        const {data} = await axios.post("http://127.0.0.1:8000/chat",
            {message: ref1.current.value});
            setRes(data);
    }
    return(
        <>
         <input type="text"  ref={ref1} placeholder="enter chat message"></input>
         <button onClick={chat}>Chat</button>
         <h1>{JSON.stringify(res)}</h1>
        </>
    )

}
export default Chat;
