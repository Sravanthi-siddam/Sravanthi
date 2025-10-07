import React, { useState } from 'react';
import './Counter.css';

function Counter() {
const [count, setCount] = useState(0);

const handleClick = () => {
setCount(count + 1);
};

return (
<div className="Counter">
<h1>Counter App</h1>
<p>Count: {count}</p>
<button onClick={handleClick}>Increment</button>
</div>
);
}

export default Counter;