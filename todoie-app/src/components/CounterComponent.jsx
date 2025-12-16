import { div } from 'framer-motion/client';
import React, { useState } from 'react';

// Whenever the value of the state changes, the 'component' re-renders itself with updated values.

// Every State is Local to its component. Any Change that is Done by a state should be re rendering its component only, not other same components.

const CounterComponent = () => {
    const [count, setCount] = useState(0); // useState return array [1st place, 2nd place] in first place there is actual value and on 2nd place there is a function which updates the 1st value.

    const [value, setValue] = useState('Krish')

    console.log("Hello World")
    return (
    <div>
        <p> Counter Component -> {count} </p>
        <h4>Number is {count%2===0? "Even":"Odd"} </h4>
        <button onClick={() => setCount(count - 1)}>-</button>
        {count}
        <button onClick={() => setCount(count + 1)}>+</button>

    </div>
  );
};

// all the hooks in react start with use. for e.g useState, useEffect
// if they do not start with use then react wont consider them hooks.



// useState Returns an array of size 2. 0th index have actual value of state, and 1st index is function that changes that values of 0th index.

// use the function name as 'set' in beginning , bcoz it is a best practise to write that. e.g: [count, setCount]

export default CounterComponent;