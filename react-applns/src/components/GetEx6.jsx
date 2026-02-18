import axios from "axios";
import { useRef,useState } from "react";

const GetEx6 = ()=>{
    const ref = useRef();
   const [photo,setPhoto] = useState({});
   const fetch_get = async({})=>{
        const {data} =  await axios.get(`https://jsonplaceholder.typicode.com/photos/${ref.current.value}`);
        console.log(data);
        setPhoto(data);
    }


   
    return(
        <>
        
            <input type="number" ref={ref} placeholder="enter photo id" ></input>   <br></br><br></br>
            <button onClick={fetch_get}>Fetch</button> <br></br> <br></br>


            <strong>id:</strong> {photo.id} <br></br><br></br>
            <strong>albumId</strong> {photo.albumId}  <br></br><br></br>
            <strong>title</strong> {photo.title}  
        
        </>
    )

}
export default GetEx6;