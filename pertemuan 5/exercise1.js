//1. IIFE
let n = (function(berat, tinggi){
    let n = berat/(tinggi * tinggi);
    return n > 25 ? "BMI Anda adalah " + n + ", Kategori kelebihan berat badan" : "BMI anda adalah" + n + ", kategori normal";
}) (100, 1.70);
console.log(n);

//2. Callback Function
function BMI (callback){
    let result = callback(55, 1.70)
    return result
}

let karen = BMI (function (berat, tinggi){
    let n = berat/(tinggi * tinggi);
    return n > 25 ? "BMI anda adalah " + n + ", kategori kelebihan berat badan" :
    "BMI anda adalah " + n + ", kategori normal";
});
console.log (karen);