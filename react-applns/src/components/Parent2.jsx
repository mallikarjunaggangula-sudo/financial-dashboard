
import { useState } from "react";
import Child2 from "./Child2.jsx";

const Parent2 = ()=>{
    const [num,setNum]  = useState(18);
    const [str,setStr] = useState(`Hello`);
    const [flag,setFlag] = useState(true);
    const [obj,setObj] = useState({frontend:`ReactJS`});
    const [list,setList] = useState([1,2,3,4,5]);
    const [list1,setList1] = useState([{pid:101,pname:`Lenovo`,pcost:10000},
                                       {pid:102,pname:`Asus`,pcost:20000},
                                       {pid:103,pname:`Dell`,pcost:30000},
                                       {pid:104,pname:`HP`,pcost:40000},
                                       {pid:105,pname:`Mag`,pcost:50000}]);
    

    return(
        <>
       <Child2  num={num} str={str}  flag={flag}  obj={obj} list={list} list1={list1}></Child2>
        </>
    )

}
export default Parent2;