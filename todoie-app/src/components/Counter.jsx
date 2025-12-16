import React, { useState } from 'react';

const Counter = () => {
    const [count, setCount] = useState(0);

    console.log(count);
    return (
        
        <div>
        <p>
        Counter - {count} 
        </p>
        <button onClick={()=>setCount(45)}>Increment</button>
        
        </div>
    );
};


export default Counter;