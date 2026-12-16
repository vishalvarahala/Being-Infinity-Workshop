let express = require("express");
let app = express();
let Port = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static('frontend'));

let user = [
    {
        "id": 1,
        "name": "John Doe",
        "gender": "Male",
        "image": "john.png"
    },
    {
        "id": 2,
        "name": "Jane Doe",
        "gender": "Female",
        "image": "jane.png"
    }
];
let nextid = 3;
function findIndex(id) {
    for (var i = 0; i < user.length; i++) {
        if (user[i].id == id) {
            return i;
        }
    }
    return -1;
}
app.get("/api/users", function (req, res) {
    return res.status(200).json(user);
})
app.get("/api/users/:id", function (req, res) {
    let id = Number(req.params.id)
    let index = findIndex(id)
    if (index == -1) {
        return res.status(404).json({ message: "User not found" });
    }
    return res.json(user[index]);
})
app.post("/api/users", function (req, res) {
    if (!req.body.name || !req.body.gender) {
        return res.status(400).json({ message: "Name and gender are required" });
    }
    let newUser = {
        "id": nextid++,
        "name": req.body.name,
        "gender": req.body.gender,
        "image": req.body.image
    }
    user.push(newUser);
    return res.status(201).json(newUser);
})
app.listen(Port, function () {
    console.log("Server is Running on Port: http://localhost:" + Port);
})
