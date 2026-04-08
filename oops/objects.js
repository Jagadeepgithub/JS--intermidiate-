//prototypes behaviour but prototypes will be in browser 
//browser
const newHero = ["hulk","spiderman"]
console.log(newHero) //in browser will get prototype

//in this prototype we have behaviur of prototype

//prototype behaviour=> it checks the values of all child,parent,grandparent untill the value gets null

//example with function

function multiply5(num){
    return num*5
}

//here function is also a object
multiply5.power =2 //we can behave it like as a object

console.log(multiply5(5))
console.log(multiply5.power)
console.log(multiply5.prototype)//this will give internal some properties

function createUser(username,score){
    this.username = username
    this.score = score
}

createUser.prototype.increment = function(){
    this.score++ //who calls go there so we use this
}
createUser.prototype.printMe = function(){
    console.log(`price is ${this.score}`)
}

//while we create prototype but without new it is error
const chai = new createUser("chai",25)
const tea = new createUser("tea",250)

chai.printMe()

//here brhind the scene
//Here's what happens behind the scenes when the new keyword is used

//A new object is created: The new keyword initiates the creation of a new javascript object.

//a prototype is linked: The newly created object gets linked to the prototype property of the constructor function. this means that it has acess to properties and methods defined on the constructor's prototype.

//The constructor is called: the constructor function is called with the specified arguments and this is called the specified arguments and this is bound to the newly created object. if no explicit retrn value is specified from the constructor. javascript assumes this, the newly created object, to be the intended return value

//the new object is returned: After the constructor function has been called, if it doen't return a non-primitive value (object,array,function,etc),the created object is returned.


 


