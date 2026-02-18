import { useState } from "react"
const Events = ()=>{
    const [num,setNum] = useState(0);
    const [login,setLogin] = useState("");
    const [x,setX] = useState(100);

    const [m,setM] = useState("");
    const func_one = ()=>{
        setNum(num+1);
    };
    const func_two = (username,password)=>{
      username == "admin" && password == `admin@123` ? setLogin(`loginSuccess`) : setLogin(`LoginFail`);
    };
    const func_three = ()=>{
        setX(x=>x+100);
    }
    const func_four = (id,name)=>{
        id == 143 &&  name  == `mahiarjuna`  ? setM(`I Love You`) : setM(`I Miss you`); 
    };

    return(
        <>
        <button onClick={func_one}>Button1</button>
        <h1>{num}</h1>

        <button onClick={()=>func_two(`admin`,`admin@123`)}>Login</button>
         <h1>{login}</h1>

         <br></br>
         <button onDoubleClick={func_three}>Button3</button>
         <h1>{x}</h1>

         <br></br>
         <button onDoubleClick={()=>func_four(143,`mahiarjuna`)}>Button4</button>
         <h1>{m}</h1>
        
        </>
    )
}
export default Events;