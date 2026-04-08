//oops
//Object literal what is it
const user ={ //this is a object literal
    username:"jagadeep",
    loginCount : 8,
    signedIn:true,
    getUserDetails:function () {
        console.log("Got user details from database")
        console.log(`Username:${this.username}`) //without this here it gives array so it has to go and find in its own object where it is located it works only when it is inside
        console.log(this) //here this is local scope it checks internally
    }
}

console.log(user.username)
console.log(user.getUserDetails())
console.log(this) //here it changes according to global scope here we didnt give any but in browser there will be global scope


//constructor function
//where we use new it is a constructor
//where we asking a new value or context it is called a constructor function
const date = new Date

//lets take a function for example
function User(username,loginCount,isLoggedIn){
    this.username = username // here this refers to myusernam // username is which is in parameters
    this.loginCount = loginCount
    this.isLoggedIn = isLoggedIn

    this.greeting = function(){
        console.log(`Welcome ${this.username}`) //here we can add still by not defining in an parameters also it will add
    }

    return this ///here this has objects as we see in globals

}
const userOne = User("deepu", 12,true)
console.log(userOne)
const userTwo = User("Jagadeep",15,false) //here it rewrite the userOne but we don't want like that
console.log(userOne)
//here we use constructor function
const userThree =new User("Pandu",15,true)
console.log(userThree)

//when we use new it will constantly will not give this
const userfour =new User("Raj",15,true)
console.log(userfour)
console.log(userfour.greeting())

//we can use see constructor prorotype
console.log(userOne.constructor) //here we didn't gave new so will give aan object 
console.log(userfour.constructor)