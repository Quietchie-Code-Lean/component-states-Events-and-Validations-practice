import { useState } from "react";
import ('./counter.css');

const Counter = () => {
    const [count, setCount] = useState(0)
    
    const addition = () => setCount((count) => count +1);
    const reset = () => setCount(0);

    const substraction = () => {
        setCount((prevCount) => {
            if(prevCount <= 0){
                return prevCount;
            }
            return prevCount -1;
        });

    }

    return(
<>
{/* 
<div className="btn-container">
        <button onClick={() => setCount((count) => count +1)}>Count is: {count} </button>
        <button onClick={()=> setCount((count) => count -1)}>Count Down</button>
        <button onClick={()=> setCount((count) => count = 0)}>Reset</button>
</div> */}

<div className="btn-container">
        <button onClick={addition}>Count is: {count} </button>
        <button onClick={substraction}>Count Down</button>
        <button onClick={reset}>Reset</button>
</div>
</>
);
};

export default Counter;