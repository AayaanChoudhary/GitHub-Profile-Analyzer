const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.get("/api/github/:username", async (req,res)=>{
    try{
        const username=req.params.username;

        const userResponse = await fetch(
          `https://api.github.com/users/${username}`
        );

        const reposResponse = await fetch(
          `https://api.github.com/users/${username}/repos?per_page=10&sort=updated`
        );

        const user = await userResponse.json();
        const repos = await reposResponse.json();

        const languages = {};

        for(const repo of repos){
            if(repo.language){
                languages[repo.language]=(languages[repo.language]||0)+1;
            }
        }

        res.json({
            user,
            repos,
            languages
        });

    }catch(err){
        res.status(500).json({error:"Something went wrong"});
    }
});


app.listen(5000,()=>{
    console.log("Backend running on port 5000");
});