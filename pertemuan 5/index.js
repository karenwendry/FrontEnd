// IIFE & Callback Function
// 1. IIFE (immediately invoked function expression)
// artinya fungsi yg langsung dipanggil atau langsung dijalankan
// self-executing anonymous function
// (function () {
//     console.log("Hello World");
// })();

// // IIFE with parameter & return value
// let output = (function (fullName) {
//     return "Hello" + fullName;
// })("John Doe");
// console.log(output);

//2. callback function
//function passed into another function as an argument
// function greetings(callback){
//     callback();
// }

// //callback function must be an anonymous function
// greetings(function () {
//     console.log("Hello Callback");
// });

//callback with parameter & return value 
function greetings(callback) {
    let result = callback("John Doe");
    console.log(result);
}

//callback function must be an anonymous function
greetings(function (fullName) {
    return "Hello " + fullName;
});

//exercise #01
//buat program untuk menghitung BMI dgn menggunakan
//IIFE & Callback Function yg memiliki parameter &
//return value 