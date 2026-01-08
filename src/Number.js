import React, { useState } from 'react';

function Number() {
    const [Num, setNum] = useState(0)
    function Increment(){
    setNum(Num + 1);
};
    function Decrement(){
    setNum(Num - 1);
};
  return (
    <div>
      <h1>the Number is {Num}</h1>
      <button onClick={Increment}>Increment</button>
      <button onClick={Decrement}>Decrement</button>
    </div>
  )
}


export default Number
