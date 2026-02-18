import axios from "axios";
import { useRef, useState } from "react";

const GetEx5 = () => {
    const [todos, setTodos] = useState({});
    const ref1 = useRef(1);

    const get_todos = async () => {
        const { data } = await axios.get(
            `https://jsonplaceholder.typicode.com/todos/${ref1.current.value}`
        );
        console.log(data);
        setTodos(data);
    }

    const fetch_todos = () => {
        get_todos();
    }

    return (
        <>
            <input type="number" ref={ref1} placeholder="enter todo id" />
            <button onClick={fetch_todos}>Fetch</button>
            <br /><br />
            
            <strong>Id:</strong> {todos.id} <br /><br />
            <strong>userId:</strong> {todos.userId} <br /><br />
            <strong>title:</strong> {todos.title} <br /><br />
            <strong>completed:</strong> {todos.completed ? 'Yes' : 'No'} <br /><br />
        </>
    )
}

export default GetEx5;