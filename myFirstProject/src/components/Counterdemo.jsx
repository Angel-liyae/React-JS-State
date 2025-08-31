import { useState } from "react";
import '../styles/CounterDemo.css';

const CounterDemo = () => {
    const [count, setcount] = useState(0);

    // const incrementBut = () => {   // Using arrow function
    //     setcount(count + 1);
    // }
    // const decrementBut = () => {
    //     setcount(count - 1);    
    // }

    function incrementBut() {    // Using expression or declaration function
        setcount(count + 1);
    }
    function decrementBut() {
        setcount(count - 1);
    }
    return (
        <>
            <h1>React UseState</h1>
            <button className="butClass" onClick={incrementBut}>+</button>
            <h1>{count}</h1>
            <button className="butClass" onClick={decrementBut}>-</button>

        </>
    );
};

export default CounterDemo;