//Own exercise

import React from 'react'
import { useState } from 'react'

function Exercisetask() {
    const [nameInp, setName] = useState("");

    const [ageInp, setAge] = useState("");

    const [emailInp,setEmail]=useState("");

    const [print, setPrint] = useState("");

    const printFun = () => {
        setPrint(nameInp);
        setPrint(ageInp);
        setPrint(emailInp);
        // setName("");
    }
    return (
        <>
            <label htmlFor="">Enter Your Name: </label>
            <input type="text" value={nameInp} onChange={(e) => setName(e.target.value)} /> <br />
            <label htmlFor="">Age:</label>
            <input type="number" value={ageInp} onChange={(e) => setAge(e.target.value)} /><br />
            <label htmlFor="">Email Id: </label>
            <input type="email" value={emailInp} onChange={(e)=>setEmail(e.target.value)}/><br />

            <button onClick={printFun}>Print</button>

            <h2>{print}</h2>
        </>
    )
}

export default Exercisetask