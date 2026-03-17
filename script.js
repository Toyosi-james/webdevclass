// let score = 10 > 5
// console.log(score)

// let myScore = 15 > 30
// console.log(myScore)

// let my_Score = 225 > 150
// console.log(my_Score)

// let myPeople = 4 < 9
// console.log(myPeople)

// let mypeople =  112 < 80
// console.log(mypeople)

// let adult = 5 == 5
// console.log(adult)

// let adults = 25 == 10
// console.log(adults)

// let myAdult = 10 == 10
// console.log(myAdult)

// let change = 15 != 15
// console.log(change)

// let changes = 25 != 30
// console.log(changes)

// let myChoice = "Toyosi" == "Toyosi"
// console.log(myChoice)

// let myName = "Patrick" != "Temidayo"
// console.log(myName)

// let mychoice =  5 >= 5
// console.log(mychoice)

// let my_choice =10 >= 20
// console.log(my_choice)

// let result = 105 === "105"
// console.log(result)

// let myresult = 200 === 200
// console.log(myresult)

// let my_result = "seyifunmi" === "Amina"
// console.log(my_result)

// let myResult = "delight" === "isreal"


// let example = 50
// example += 25
// console.log(example)

// let test = 100 > 30
// console.log(test)

// let test2 = 40 > 102
// console.log(test2)

// let test3 = 250 < 100
// console.log(test3)

// let test4 = 500 < 480
// console.log(test4)

// let test5 = 500 == "500"
// console.log(test5)

// let test6 = "Toyosi" === "Toyosi"
// console.log(test6)

// let test7 = 25 != 25 
// console.log(test7)

 
// logical operators

// AND &&
// OR ||
// NOT !


// let schoolFees = true
// let id = false
// let handOut = true

// let entry = schoolFees && id && handOut

// console.log(entry)

// let umbrella = true
// let raincoat = false
// let booth = false

// let itsRaining = umbrella && raincoat && booth

// console.log(itsRaining)

// let examScore = 100 > 50 
// let passed = 30 < 45

// let theResult = 100 > 50 && 30 < 45

// console.log(theResult)

// let choosing = 50 >= 50
// let choosing2 = 45 < 20
// let choosing3 = "Toyosi" == "Sade"
// let usChoose = choosing && choosing2 && choosing3

// console.log(usChoose)

// let male = "Joseph" === "Joseph"
// let hisAge = 50 == "50"

// let momentOfTruth = male && hisAge
// console.log(momentOfTruth)

// let schoolReceipt = false
// let schoolId = false
// let handOuts = true

// let Ourgirl = schoolReceipt || schoolId || handOuts
// console.log(Ourgirl)

// let kid = 5 > 10
// let teen = 10 < 15
// let adult = 18 == 19

// let audience = kid || teen || adult

// console.log(audience)

// let email = false
// let phoneNumber = false
// let date = false
// let thumb = false
// let login= email || phoneNumber || date || thumb
// console.log(login)

// let myHair = true 

// let myEvidence = !myHair

// console.log(myEvidence)

// let checkOut = 20 < 5 
// let checkOut2 = 10 > 5 

// let checkOutAnswer = checkOut && !checkOut2

// console.log(checkOutAnswer)

// let speakers = "Micheal" === "Temi"
// let speaker1 = !speakers
// console.log(speaker1)


// if = keyword used to start a condition
// (condition)= the test javascript checks
// {}= the block of code that runs

let age = 12

if (age >= 15){
    console.log("you are eligible to vote")}
else{
console.log("You are not eligible to vote")

}


let myName = "Toyosi james"

if (myName === "Toyosi"){

    console.log("Your name is correct")

}

let score = 75
let attendance = 30

if (score >= 50 && attendance >= 70){
    console.log("student passed")
}else{
    console.log("student failed")
}

let temperature = 100

if (temperature >= 120){
    console.log("it is hot")
}else{
    console.log("it is cold")
}


let isLoggedIn = true

if (!isLoggedIn){

    console.log("Please Log In")
}else{
    console.log("welcome back")
}

let scores = 15

if (scores >= 70){
    console.log("Excellent")
} else if (scores >= 50){
    console.log("Very good")
}else if (scores >= 40){
    console.log("pass")
}else {
    console.log("fail")
}

// let ageChecker = prompt("Enter Your Age")

// if (ageChecker <= 12){
//     alert("You are a child")
// }else if (ageChecker <= 19){
//     alert("You are a teenager")
// }else if (ageChecker <= 59){
//     alert("You are an adult")
// }else{
//     alert("You are an oldie")
// }

// let  spell = "Toyosi" + " "+ "James"

// console.log(spell)

// console.log("welcome Toyosi")
// console.log("welcome Partrick")
// console.log("welcome Ismail")
// console.log("welcome seyifunmi")

function greeting( name){

    console.log("welcome" +" "+ name)
}

greeting("Toyosi")
greeting("Partrick")
greeting("Ismail")
greeting("Shalewa")

function addNumbers (a, b){
  console.log(a + b)
}
addNumbers(10, 15)
addNumbers(5 , 25)



function checkResult (score){

    if (score >= 50){
        console.log('you passed')
    }else{
        console.log("you failed")
    }
}
checkResult(55,)
checkResult(76)
checkResult(20)


function testReturn (age, ages){
    console.log(age + ages )
}
testReturn (55, 29)

function calculatePrice (price, tax){
    return price + tax
}
let total = calculatePrice(55 , 20)
console.log(total)

let myTest=  50

let myAnswer = total + myTest
console.log(myAnswer)