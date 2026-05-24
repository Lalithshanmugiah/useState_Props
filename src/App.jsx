import { useState } from 'react'
import './App.css'
import RepoCard from './Repocard.jsx';

function App(){
  const [Count, setCount] = useState(0);

  return(
    <div>
      <h1 className="title">Github Repo </h1>
      <RepoCard
      name="react js Learning"
      owner="lalith shanmugiah"
      stars={10}/>
      <RepoCard
      name="Ai Learning"
      owner="Keerthi Vasan"
      stars={5}/>
      <RepoCard
      name="Node js Learning"
      owner="Kumar"
      stars={8}/>
    </div>
  )
}

export default App
