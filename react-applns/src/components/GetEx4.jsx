import axios from "axios";
import { useRef, useState } from "react";

const GetEx4 = () => {
    const ref1 = useRef(1);
    const [albums, setAlbums] = useState({});
    
    const get_albums = async () => {
        const { data } = await axios.get(
            `https://jsonplaceholder.typicode.com/albums/${ref1.current.value}`
        );
        console.log(data);
        setAlbums(data); 
    }
    
    const fetch_albums = () => {
        get_albums();
    }

    return (
        <> 
            <input type="number" ref={ref1} placeholder="enter album id" />
            <button onClick={fetch_albums}>Fetch</button>
            <br />
            <strong>ID:</strong> {albums.id} <br />
            <strong>User ID:</strong> {albums.userId} <br />
            <strong>Title:</strong> {albums.title} <br />
        </>
    )
}

export default GetEx4;