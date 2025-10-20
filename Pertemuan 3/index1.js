//JavaScript Variable & Operators
//1. javascript variable
//let = bisa diubah, cons tidak bisa
// let fullName = "John Doe" //camel case
// let FullName = "John Doe" //pascal case
// let full_name = "John Doe" //snake case

//tipe tipe data
// const gender = "male" // string
// let age = 30 // number integer
// let weight = 90.6 // Number float
// let isMarried = false // Boolean
// let grade = null // null (masih kosong blm ada isi)
// let address // Undefined (tidak ada nilai apa apa, blm tau number kah atau string atau apa)

// console.log(gender)

//2. javascript operator
// a. Arithmetic Operator (+, -, *, /, %, **)
// let bil1 = 20
// let bil2 = 5
// console.log(bil1 + bil2) //25
// console.log(bil1 - bil2)
// console.log(bil1 * bil2)
// console.log(bil1 / bil2)
// console.log(bil1 % bil2)
// console.log(bil1 ** bil2)

//mini excercise 
// buatlah program yg menghitung luas lingkaran
// dimana r/jari2 anda entukan sendiri
// const PHI = 3.14
// let r = 5
// let luas = PHI * (r * r)
// console.log(luas)

//b. assignment operator (=, +=, -=, *=, /=)
// let bilangan = 5
// bilangan = bilangan + 10 // 15
// bilangan += 5 //20 (sederhanakan)

// //c. string operation (+) concatination
// const firstName = "John"
// const lastName = "Doe"
// const fullName = firstName + " " + lastName
// console.log(fullName)

// //d. Relational Operator (==, ===, >, <, >=, <=, !=)
// let bil1 = 10
// let bil2 = 20
// let bil3 = "10"

// console.log (bil1 == bil3) //true (dia cmn cek nilainya)
// console.log (bil1 === bil3) //false (karna dia cek tipe datanya juga)

// // e. logical operator (&&, ||, !)
// console.log (true && true) //true
// console.log (true && false) //false
// console.log (false && false) //false

// console.log (true || true) //true
// console.log (true || false) //true
// console.log (false || false) //false

// console.log (!true) //false

// //f. temary operator (? :)
// let age = 16
// let isEligible = age >= 17 ? "Bisa Buat KTP" : "Belum bisa buat KTP"
// console.log(isEligible)

//buat program yg dpt menghitung BMI
//RUMUS = berat (kg) / tinggi (m) * tinggi (m))
// tampilkan hasilnya, jika BMI > 25 --> "BMI anda adalah ____, kategori kelebihan berat badan"
let berat = 55
let tinggi = 1.70
let BMI = berat / (tinggi * tinggi)
let isEligible = BMI >= 25 ? "BMI anda adalah" + BMI + ",kategori kelebihan berat badan" : "BMI anda adalah" + bmi + ",kategori normal"
console.log(isEligible)