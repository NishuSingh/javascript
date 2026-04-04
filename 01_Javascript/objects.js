
const mySymbol = Symbol("key1")
const jsUser = {
    name: "Loki",
    age: 2,
    location : "Melbourne",
    email : "lokiwoofs@gmail.com",
    isLoggedIn : true,
    lastLoginDate: ["Monday", "Saturday"],
    "full name" : "Loki Patel",
    [mySymbol] :"mykey1"

}

console.log (jsUser.email)
console.log(jsUser["email"]);
console.log(jsUser["full name"]);
console.log(jsUser[mySymbol]);
console.log(typeof jsUser[mySymbol]);

jsUser.email="loki.patel@gmail.com"
// Object.freeze(jsUser)
jsUser.email= "loki@gmail.com"
console.log(jsUser.email)

jsUser.location = function(){
    console.log(`victoria + ${this.email}`)

}
console.log(jsUser.location());





