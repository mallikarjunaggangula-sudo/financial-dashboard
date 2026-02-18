import axios from "axios";
import { useEffect,useState } from "react";


const GetEx7 = ()=>{
    const [num,setNum] = useState();
    const [arr,setArr] = useState([]);
    const [num1,setNum1] = useState();
    const [num2,setNum2] = useState();
    const get_data = async()=>{
      const{data} =  await axios.get(`https://dummyjson.com/products`,{headers:{
            "Authorization": "Bearer dummy_token_123",
            "Content-Type": "application/json",
            "X-Custom-Header": "MyTestHeader"
        }});

        const {limit,products,skip,total} = data;
        setNum(limit);
        setArr(products);
        setNum1(skip);
        setNum2(total);

        
    }

    useEffect (()=>{
        get_data();
    },[]);

    return(
        <>
        <h1>{num}</h1>
    
     <table border={1}
           align="center"
           cellPadding={10}
           cellSpacing={10}>
            <thead>
                <tr>
                    <th>id</th>
                    <th>title</th>
                </tr>
            </thead>
             <tbody> 
                    {arr.map((element, index) => {
                        return (
                            <tr key={index}>
                                <td>{element.id}</td>
                                <td>{element.title}</td>
                            </tr>
                        )
                    })}
                </tbody>
           </table>

        <h1>{num1}</h1>
        <h1>{num2}</h1>
        
        
        </>
    )
}
export default GetEx7;