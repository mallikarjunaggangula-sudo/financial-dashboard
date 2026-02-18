import { useState } from "react";

const State = ()=>{
    const [str,setStr] = useState(`React`);
    const [num1,setNum1] = useState(200);
    const [num2,setNum2] = useState(100);
    const [flag,setFlag] = useState(true);
    const [list1,setList1] = useState([100,200,300,400,500,600,700]);
    const [obj,setObj] = useState({frontend:`Reactjs`,backend:`NodeJS`,database:`SQL`});
    const [obj1,setObj1] = useState([{eid:101,ename:`Arjun`,esal:10000,eimg:`https://reqres.in/img/faces/1-image.jpg`},
                                     {eid:102,ename:`Malli`,esal:20000,eimg:`https://reqres.in/img/faces/2-image.jpg`},
                                     {eid:103,ename:`Krishna`,esal:30000,eimg:`https://reqres.in/img/faces/3-image.jpg`},
                                     {eid:104,ename:`Madhava`,esal:40000,eimg:`https://reqres.in/img/faces/4-image.jpg`},
                                     {eid:105,ename:`Mahi`,esal:50000,eimg:`https://reqres.in/img/faces/5-image.jpg`}])
 return(
<>

<table border={1}
      align="center"
      cellPadding={10}
      cellSpacing={10}>
<thead>
    <tr>
        <th>eid</th>
        <th>ename</th>
        <th>esal</th>
        <th>eimg</th>
    </tr>
</thead>
<tbody>
{
  obj1.map((x,y)=>{
    return(<tr key={y}>
        <td>{x.eid}</td>
        <td>{x.ename}</td>
        <td>{x.esal}</td>
        <td>
            <img src={x.eimg} width="50px" alt="img1"></img>
        </td>
    </tr>)
  })

}

</tbody>
<tfoot></tfoot>

</table>
<hr></hr>
<h1>{obj.frontend}...{obj.backend}...{obj.database}</h1>
<hr></hr>

<h1>{
    list1.map((x,y)=>{
        return(<p key={y}>{x}</p>)
    })
    }</h1>
   


<hr></hr>
<h1>{str}</h1>
<h1>Addition : {num1 + num2}</h1>
<h1>{
     flag ? num1 : num2 
    }
     
     <hr></hr>
    {
     !flag ? num1 : num2 
    }
    </h1>
</>

)
}
export default State;