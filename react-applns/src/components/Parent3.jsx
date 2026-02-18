
import { useState } from "react";
import Child3 from "./Child3.jsx";

const Parent3 = ()=>{
    const [str,setStr] = useState(`Arjuna`);
    const [num,setNum] = useState(18);
    const [flag,setFlag] = useState(true);
    const [obj,setObj] = useState({frontend:"ReactJS"});
    const [list,ssetList] = useState([1,2,3,4,5]);
    const [list1,setList1] = useState([{pid:101,pname:`Lenovo`,pcost:10000},
                                       {pid:102,pname:`Asus`,pcost:20000},
                                       {pid:103,pname:`Dell`,pcost:30000},
                                       {pid:104,pname:`HP`,pcost:40000},
                                       {pid:105,pname:`Mag`,pcost:50000}])

    return(
        <>
        <Child3 str={str} num={num} flag={flag}
                obj={obj} list={list} list1={list1}></Child3>
        
        </>
    )

}
export default Parent3;