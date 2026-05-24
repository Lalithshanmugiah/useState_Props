import './App.css';
import { useState } from 'react';

function RepoCard({ name, owner, stars }) {


    const [count, setCount] = useState(stars);

    return(
        <div className="card">

            <h2>{name}</h2>

            <p>Owner: {owner}</p>

            <p>⭐ Stars: {count}</p>

            <button onClick={() => setCount(count + 1)}>
                Star Repo
            </button>

        </div>
    );
}

export default RepoCard;