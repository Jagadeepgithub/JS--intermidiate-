//Object related 
//getOwnPropertyDescriptor

console.log(Math.PI)
//i want to change the PI value
Math.PI = 5
console.log(Math.PI) //but it is not changing

//in backed what it is happening why it is not changing we will see

const descriptor = Object.getOwnPropertyDescriptor(Math,"PI")
console.log(descriptor)

//we write a new object

const chai ={
    name:"ginger chai",
    price:250,
    isAvailable : true
}

console.log(chai)

//we can directly use getOwnPropertyDescription 
//but it should be given with the property
console.log(Object.getOwnPropertyDescriptor(chai)) //with this directly we get undefined

console.log(Object.getOwnPropertyDescriptor(chai,"name"))


//we can define our properties with three parameters

Object.defineProperty(chai,'name',{
    writable : false,
    enumerable:false
})
console.log(Object.getOwnPropertyDescriptor(chai,'name'))


//in real time senarios we use property of this like

const chai1={
    name:"ginger",
    age:2500,
    isAvailable:true,

    orderChai:function(){
        console.log("chai nahi bani")
    }

}

//if we given the object directly in function it will get probelm
for (const [key,value] of Object.entries(chai1)) {//we have to use this obh
    if(typeof value !== 'function'){
        console.log(`${key}:${value}`)
    } //we have to use here type of to remove the function orelse the function format will be appear
        
}