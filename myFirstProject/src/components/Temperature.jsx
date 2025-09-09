// This is the challenge for Temperature using state 

import React, { useState } from 'react'
import '../styles/Temperature.css'


function Temperature() {

    const [count, setcount] = useState(0);


    const setColor = () => {
    
        if (count <= 10 && count >= 0) return "lightblue";
        if (count >= 10 && count <= 20) return "yellow";
        return "red";
    };

    return (
        <>
            <h2 style={{ textAlign: 'center' }}>Temperature Control App</h2>
            <div className='main'>
                <h1 className='res' style={{ backgroundColor: setColor() }}>{count}C</h1>
                <div className='buts'>
                    <button className='but' onClick={() => setcount(count + 1)}>+</button>
                    <button className='but' onClick={() => setcount(count - 1)}>-</button>
                </div>
            </div>

        </>
    )
}

export default Temperature