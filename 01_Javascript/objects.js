
// const mySymbol = Symbol("key1")
// const jsUser = {
//     name: "Loki",
//     age: 2,
//     location : "Melbourne",
//     email : "lokiwoofs@gmail.com",
//     isLoggedIn : true,
//     lastLoginDate: ["Monday", "Saturday"],
//     "full name" : "Loki Patel",
//     [mySymbol] :"mykey1"

// }

// console.log (jsUser.email)
// console.log(jsUser["email"]);
// console.log(jsUser["full name"]);
// console.log(jsUser[mySymbol]);
// console.log(typeof jsUser[mySymbol]);

// jsUser.email="loki.patel@gmail.com"
// // Object.freeze(jsUser)
// jsUser.email= "loki@gmail.com"
// console.log(jsUser.email)

// jsUser.location = function(){
//     console.log(`victoria + ${this.email}`)

// }
// console.log(jsUser.location());

// const singletonObject = new Object() // cannot create multiple objects of singleton class
// const nonSingletonObject = {}

// console.log(singletonObject);
// console.log(nonSingletonObject);

// const regularUser ={
//     email: "Loki@gmail.com",
//     fullname : {
//         userFullName :{
//             firstName :"Loki",
//             lastName :"Patel"
//         }
//     }
// }

const object1 = {1 :"a", 2: "b"}
const object2 = {3 :"c", 4 :"d"}

console.log(object1, object2)
const object3 = Object.assign(object1,object2)
console.log(object3);
console.log(object1);
console.log(object2);

console.log(Object.assign({}, object1,object2));

console.log(Object.keys(object1));
console.log(Object.values(object1));
console.log(Object.entries(object1));
console.log(Object.hasOwn(object1, "7"));

const course ={
    courseName : "Javascript",
    courseInstructor : "Loki",
    coursePrice : 999,
    coursePlatform : "INTERNET"
}

console.log(course.courseInstructor);  

const {courseInstructor: instructor} = course // object destructuring
console.log(instructor);







