import axios from "axios";
import { useRef,useState } from "react";

const PostEx2 = ()=>{

    const ref1 = useRef(null);
    const ref2 = useRef(null);
    const ref3 = useRef(null);
    const ref4 = useRef(null);
    const ref5 = useRef(null);
 
    const [res,setRes] = useState(null);

    const post_ex = async ()=>{
      const {data} =    await axios.post(`https://jsonplaceholder.typicode.com/comments/`,
                        {id:parseInt(ref1.current.value),
                         postId:parseInt(ref2.current.value),
                         name:(ref3.current.value),
                         email:(ref4.current.value),
                         body:(ref5.current.value)
                        });
                        setRes(data);
    }

    return(

        <>
        <fieldset>
            <legend>PostEx2</legend>
            <input type="number" ref={ref1} placeholder="enter id"></input> <br></br><br></br>
            <input type="number" ref={ref2} placeholder="enter postId"></input> <br></br><br></br>
            <input type="text" ref={ref3} placeholder="enter name"></input> <br></br><br></br>
            <input type="text" ref={ref4} placeholder="enter email"></input> <br></br><br></br>
            <input type="text" ref={ref5} placeholder="enter body"></input> <br></br><br></br>

            <button onClick={post_ex}>Post_Ex2</button>
            <p>{JSON.stringify(res)}</p>
        </fieldset>
        
        </>
    )
}
export default PostEx2;