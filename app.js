const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("<h1>Automatically deployed from GitHub Actions</h1>");
});

app.use((req,res)=>{
    res.status(404).send("Page not found");
});

app.listen(PORT, ()=>{
    console.log(`Running on ${PORT}`);
});