//Product task

import React from 'react'
import { useState } from 'react'

function State() {
  const [times, settimes] = useState(0);

  const timesFun = () => {

    settimes(times + 2);
  }
  return (
    <>
      <p>You're clicked {times} times</p>
      <p>The number of times you have Clicked is {times % 2 === 0 ? "Even" : "Odd"}!</p>

      <button onClick={timesFun}>Click me</button>
    </>
  )
}

export default State