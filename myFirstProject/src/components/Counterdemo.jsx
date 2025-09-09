// This is the task using state and useEffect ...

import { useState } from "react";
import { useEffect } from "react";
import '../styles/CounterDemo.css';

const CounterDemo = () => {
    const [count, setcount] = useState(0);

    const [hide, sethide] = useState(false);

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

    useEffect(() => {
        console.log("Component Mount");
        return () => {
            console.log("Component Unmounted");
        }
    }, [])

    useEffect(() => {
        console.log(count, "Count Updated");

    }, [count])
    return (
        <>

            {hide ? (

                <button className="hide" onClick={() => sethide(false)}>Show Component</button>
            ) : (

                <div className="main">
                    <h1>React UseState</h1>
                    <button className="butClass" onClick={incrementBut}>+</button>
                    <h1>{count}</h1>
                    <button className="butClass" onClick={decrementBut}>-</button>
                    <br />
                    <button className="hide" onClick={() => sethide(true)}>Hide Component</button>
                </div>
            )}

        </>
    );
};

export default CounterDemo;