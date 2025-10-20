// //JavaScript Function
// //cara 1. Funtion declaration
// function greetings(){
//     console.log("Hello World")
// }
// greetings() //call function
// //cara 2. Fuction expression
// const greetings2 = function(){
//     console.log("Hello World")
// }
// greetings2()

//Function with input (argument & parameter)
//and output(return value)

//cara 1           parameter
// function greetings(fullName){
//     return "Hello " + fullName
// } 
// //                     argument
// let output = greetings("John Doe")
// console.log(output)

// //cara 2                    parameter
// const greetings2 = function(fullName){
//     return "Hello " + fullName
// }
// //                      argument
// let output2 = greetings2("Jane Doe")
// console.log(ooutput2)

//Global, local, Block Scope Variable
let x = 10 //global variable
console.log(x) //10
function func1() {
    let y = 20  //local variable
    console.log(x) //10
    console.log(y) //20
    if(true){
        let z = 30 //Block Variable
        console.log(x) //10
        console.log(y) //20
        console.log(z) //30
    }
}
func1()

//mini exercise
//Modifikasi mini exercisse terakhir ttg menghitung BMI
//dengan menggunakan function dimana berat & tinggi 
//sebagai argument (input) dan BMI sebagai output


function calculateBMI(berat, tinggi){
    let bmi = berat / (tinggi * tinggi)
    return bmi > 25 ? "BMI anda adalah" + bmi + ",kategori kelebihan berat badan" : "BMI anda adalah" + bmi + ",kategori normal"

}

let output = calculateBMI(90, 1.7)
console.log(output)

//pelajari dirumah tentang IIFE & callback function