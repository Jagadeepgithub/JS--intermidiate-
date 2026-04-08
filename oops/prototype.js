//prototype



let myName = "hitesh    "
let mychannel = "chai    "

//we have to find length
//here we use trim() but it is just for beginers
console.log(myName.trim().length)
//here wwe use trueLength
console.log(myName.trueLength) //gives undefined


let myHero = ["thor","spiderman"]

let heroPower = {
    thor : "hammer",
    spiderman :"sling",

    getSpidermanPower:function(){
        console.log(`Spidy power is ${this.spiderman}`)
    }
}


//we can use factory function to add in prototype
Object.prototype.jagadeep = function(){
    console.log(`Jagadeep is present in all objects`)
}

heroPower.jagadeep()
//here we added all in the prototype
myHero.jagadeep() //=> but here what we write in object it gives to array also

///here we will see in array now
//but here in objects there should not be there to acces 

Array.prototype.HeyJagadeep = function(){
    console.log(`Jagadeep says hello`)
}

myHero.HeyJagadeep()

//heroPower.HeyJagadeep() => this gives error so it is in array but not in object


//Inheritence

//old syntax

const user ={
    name:"jagadeep",
    email:"jaga@gmail.com"
}

const Teacher = {
    makeVideo : true
}

const teachingSupport = {
    isAvailable: false
}

const TASupport = {
    makeAssignment : "JS assignment",
    fullTime:true,
    __proto__: teachingSupport //this ttoal is a old version so we can access of Teching support to a this function
}

Teacher.__proto__ =user // we can acees outside also 

//modern syntax


//we have to aceess object
Object.setPrototypeOf(teachingSupport/* here teching support is going to all the properties of teacher*/,Teacher) // set the prototype of a soecified object 0 to object proto or null. returns the object 0.



//here we have to addd a true length
let anotherUsername = "chaiaurcode    "
//in prototype there ill bw no trueLength we have to add

String.prototype.trueLength=function(){
    console.log(`${this}`)
    console.log(`True length is: ${this.trim().length}`)
}
anotherUsername.trueLength()
//we directly acees now in strings

"Jagadeeep      ".trueLength()
myName.trueLength()

