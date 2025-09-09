// This is the challenge of Ecommerce site using state

import React from 'react'
import '../styles/Ecommerce.css'
import { useState } from 'react'


function Ecommerce(props) {
    const [mail, setMail] = useState("");

    const [pass, setpass] = useState("");

    return (
        <>
            <div className='topMain'>
                <img src={'./ecommerce.jpg'} className='photo'/>
                <div className='main'>

                    <h3>Sign in or create account</h3> 

                    <p className='small'>Email or mobile number</p>

                    <input type="text" value={mail} onChange={(e) => setMail(e.target.value)} /> <br /><br />

                    <p className='small'>Password</p>

                    <input type="password" value={pass} onChange={(e) => setpass(e.target.value)} /> <br />

                    <p className='con'>Continue</p> 

                    <p className='smal'>Log in Bussiness Account?</p>

                    <p className='sma'>Go Back</p>

                </div>
                <div>
                    <h5 className='new'>New to Amazon?</h5> 
                    <h6 className='create'>CREATE NEW ACCOUNT</h6>
                </div>
            </div>
        </>
    )
}

export default Ecommerce