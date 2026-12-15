let express = require("express")
let app = express()
let Port = process.env.PORT || 3000
app.listen(Port,function(){
    console.log("Server is Running on Port: http://localhost:"+Port)
})
app.use(express.static('frontend'));
app.get("/",(req, res) => {
  res.sendFile('frontend/profile.html',{ root: __dirname})
})



