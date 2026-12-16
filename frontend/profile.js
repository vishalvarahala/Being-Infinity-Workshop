let user = [
    {
        "name": "John Doe",
        "gender": "Male",
        "image": "john.png"
    },
    {
        "name": "Jane Doe",
        "gender": "Female",
        "image": "jane.png"
    }
]
// console.log(user[0].gender)
let curId = 0
// function toggleUser(){
//     curId = 1 - curId
//     let userName = document.querySelector(".name")
//     let userGender = document.getElementById("gender")
//     let Image = document.getElementById("userImage")
//     userName.innerHTML = user[curId].name
//     userGender.innerHTML = user[curId].gender
//     Image.src = user[curId].image
// }
curId = 1 - curId
let userName = document.querySelector(".name")
let userGender = document.getElementById("gender")
let Image = document.getElementById("userImage")
let a = document.querySelector(".b1")
a.addEventListener("click", function () {
    curId = 1 - curId
    userName.innerHTML = user[curId].name
    userGender.innerHTML = user[curId].gender
    Image.src = user[curId].image
    document.getElementsByTagName("body")[0].style.backgroundColor = curId === 0 ? "bisque" : "beige"
})
let b = document.querySelector(".b2")
b.addEventListener("click", function () {
    fetch("https://randomuser.me/api")
        .then(function (response) {
            return response.json()
        })
        .then(function (data) {
            let userName = document.querySelector(".name")
            let userGender = document.getElementById("gender")
            let Image = document.getElementById("userImage")
            userName.innerHTML = data.results[0].name.first + " " + data.results[0].name.last;
            userGender.innerHTML = data.results[0].gender;
            Image.src = data.results[0].picture.large;
        })

        .catch(function (error) {
            console.log("Error fetching random user:", error)
        })
    })
// function randomUser() {
//     fetch("https://randomuser.me/api")
//         .then(function (res) {
//             return res.json();
//         })
//         .then(function (data) {
//             let userName = document.querySelector(".name")
//             let userGender = document.getElementById("gender")
//             let Image = document.getElementById("userImage")
//             userName.innerHTML = data.results[0].name.first + " " + data.results[0].name.last;
//             userGender.innerHTML = data.results[0].gender;
//             Image.src = data.results[0].picture.large;
//         })
//         .catch(function (err) {
//             console.log("Error occurerd :", err);
//         })
// }    
