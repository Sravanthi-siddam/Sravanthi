import React, {useState, useEffect} from 'react';
const ApiData = () =>{
    const [data, setData] = useState([]);
    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/todos').then(response=>response.json())
        .then(json => setData(json))}, [])
    return(
        <div>
            <ul>
                {data.map(item=>(
                    <li key={item.id}>
                        <strong>ID:</strong>{item.id},
                        <strong>UserId:</strong>{item.userId}
                        <strong>Tittle:</strong>{item.title},
                        <strong>Completed:</strong>{item.completed}
                    </li>
                ))}
            </ul>
            
        </div>

    );
    }
    export default ApiData;