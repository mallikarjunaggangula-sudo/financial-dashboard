
import Child5 from "./Child5.jsx"
import { useState } from "react";
const Parent5= ()=>{
    const [num,setNum] = useState(100);
 return(
    <>
    <Child5 num={num}></Child5>
    </>
 )
}
export default Parent5;