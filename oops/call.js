//real time senario in react

function SetUsername(username){
    //complex DB calls => it checks in DB whether exists
    this.username = username
    console.log("called") //check  whether the call is calling or not
}

function createUser(username,email,password){
    SetUsername(username),//directly by saying this it will noe take username we have to  all it
    SetUsername.call(username) //.call => it just tajes the reference and it just the passes 
    SetUsername.call(this, username) // this will take the data in that useer and it gives it to you in this
    this.email = email,
    this.password = password
    
}


//lets create a user

const user = new createUser("Jagadeep","jaga@gmail.com","12345")
console.log(user)

