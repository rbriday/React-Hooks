import { useEffect, useState } from "react";
import Todo from "../Todo/Todo";


const Todos = () => {
    const [todos, setTodos] = useState([]);

    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/todos')
        .then(res => res.json())
        .then(data => setTodos(data)
        )
    },[])
    return (
        <div>
            <h2 style={{textAlign:'center', fontSize:'40px'}}>Todos List Items : {todos.length} </h2>
            <div className="todos">
             {
                todos.map(todo => <Todo todo={todo}></Todo>)
             }
            </div>
        </div>
    );
};

export default Todos;