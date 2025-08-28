import { useState } from "react";


const Counter = () => {
    const [count, setCount] = useState(0);

    const handleAdd = () =>{
        // const newCount = count + 1;
        // setCount(newCount);
        if(count < 10){
            setCount(count + 1)
        }  
    }
    const handleRmove = () => {
        // const newCount = count - 1;
        // setCount(newCount); 
        if(count > 0){
            setCount(count - 1);
        }
    }
    return (
        <div className="count">
            <h2>Counter : {count} </h2>
            <button onClick={handleAdd}>Increment</button>
            <button onClick={handleRmove}>Decrement</button>
        </div>
    );
};

export default Counter;