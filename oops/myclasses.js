//classes


//how to write class
class user{
    constructor(username,email,password){
        this.username = username,
        this.email = email,
        this.password = password
    }
    //in class we will write waht we want here but in background
    encryptedPassword(){
        return `${this.password}abc`
    }
    changeUsername(){
        return `${this.username.toUpperCase()}`
    }
}
const chsai = new user("jagadeep","jaga@gmail.com","1235")
console.log(chsai)
console.log(chsai.encryptedPassword())
console.log(chsai.changeUsername())



//behind the scene what is happening


//behind the scene by not using the class
function User1(username,email,password){
    this.username = username,
    this.email = email,
    this.password = password
}

User1.prototype.encryptedPassword = function(){
    return `${this.password}abcd`
}

User1.prototype.toUpperCase = function(){
    return `${this.username.toUpperCase()}`
}

const tea = new User1("chai","chai@gmail.com","12356")
console.log(tea)
console.log(tea.encryptedPassword())
console.log(tea.toUpperCase())

//***************************************************************************************** */
//inheritence

//basic class
class user2{
    constructor(username){
        this.username = username
    }
    logMe(){
        console.log(`USERNAME is ${this.username}`)
    }
}
 const name = new user2("jagadeep")
 console.log(name)
 console.log(name.logMe())


 //here we inherit with user2 => how to do

 //super()
 class Teacher extends user2{ //here extends will take you for which we refered
    constructor(username,email,password){
        super(username),
        this.email = email,
        this.password = password
    }
    //we want addd in class
    addCourse(){
        console.log(`A new course was aadded by ${this.username}`)
    }
 }

const tech = new Teacher("Lahari","lahari@badri.com","laharibadri123")
console.log(tech.password)
tech.addCourse()
//here it inherits user2 it can access what in it
tech.logMe()

const chai  = new user2("masalachai")
console.log(chai.username)
chai.logMe()

console.log(user2===Teacher)

console.log(chai === user2)

//instance of
console.log(chai instanceof user2)
console.log(tech instanceof user2) //in instanceof which we are inherited it should be left or firsty orelse error

//************************************************************************************************** */

//mostly used in real time

//create a class
class User3{
    constructor(username,email){
        this.username = username,
        this.email = email
    }
    logMe(){
        console.log(`Username of ${this.username} and his email is ${this.email}`)
    }
    //to use all the users this one
    //but if we kept static it will stop here without giving access
    static createId(){
        return `123`
    }
}

const phone = new User3("Rajesh","raj@gmail.com")
console.log(phone)


//lets creayte another class

class NewTeacher extends User3{
    constructor(username,email,phonetype){
        super(username,email),
        this.phonetype = phonetype
    }

}
const iphone = new NewTeacher("lahari","badri@gmail.com","Iphone pro")
console.log(iphone.email)
iphone.logMe()
//child also it will not give access of inherit when we put static
//console.log(iphone.createId()) => gives error


console.log(iphone instanceof User3)
