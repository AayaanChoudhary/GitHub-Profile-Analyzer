import React,{useState} from "react";
import {createRoot} from "react-dom/client";
import axios from "axios";
import "./style.css";


function App(){

const [name,setName]=useState("");
const [data,setData]=useState(null);

async function search(){
 const res=await axios.get(
 `http://localhost:5000/api/github/${name}`
 );
 setData(res.data);
}


return <div className="container">

<h1>GitHub Profile Analyzer</h1>

<div className="search">
<input
placeholder="Enter github username"
value={name}
onChange={e=>setName(e.target.value)}
/>
<button onClick={search}>Analyze</button>
</div>


{data && 
<div className="card">

<img src={data.user.avatar_url}/>

<h2>{data.user.name}</h2>

<p>{data.user.bio}</p>

<div className="stats">
<div>Followers<br/>{data.user.followers}</div>
<div>Repos<br/>{data.user.public_repos}</div>
<div>Following<br/>{data.user.following}</div>
</div>


<h3>Languages</h3>

{
Object.entries(data.languages).map(([x,y])=>
<p>{x}: {y}</p>
)
}


<h3>Recent Repositories</h3>

{
data.repos.map(repo=>
<div className="repo">
<b>{repo.name}</b>
<p>{repo.description}</p>
</div>
)
}

</div>
}

</div>

}


createRoot(document.getElementById("root")).render(<App/>);