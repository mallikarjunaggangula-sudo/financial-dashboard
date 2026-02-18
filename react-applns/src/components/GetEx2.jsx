import axios from "axios";
import { useState,useEffect } from "react";
const GetEx2 = ()=>{
    const [comments,setComments] = useState([]);
    const get_comments = async ()=>{
        const {data} = await axios.get("https://jsonplaceholder.typicode.com/comments/");
        console.log(data);
        setComments(data);
    }

    useEffect(()=>{
        get_comments();
    },[])
return(
    <>
    <table  border={1}
            align="center"
            cellPadding={10}
            cellSpacing={10}>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>name</th>
                        <th>PostId</th>
                        <th>email</th>
                        <th>body</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        comments.map((element,index)=>{
                            return(<tr key={index}>
                                <td>{element.id}</td>
                                 <td>{element.name}</td>
                                  <td>{element.postId}</td>
                                  <td>{element.email}</td>
                                   <td>{element.body}</td>
                                
                            </tr>)
                        })
                    }
                </tbody>
                <tfoot></tfoot>

    </table>
    
    </>
)
}
export default GetEx2;