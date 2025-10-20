// Array Exercises

let people = ["Greg", "Mary", "Devon", "James"];

// 1.for-loop
for (let i = 0; i < people.length; i++) {
  console.log(people[i]);
}

// 2.forEach
people.forEach(person => console.log(person));

// 3.Hapus "Greg"
people.shift();

// 4.Hapus "James"
people.pop();

// 5.Tambah "Matt" di depan
people.unshift("Matt");

// 6.Tambah "Karen" di belakang
people.push("Karen");

// 7.for-loop, stop "Mary"
for (let i = 0; i < people.length; i++) {
  console.log(people[i]);
  if (people[i] === "Mary") break;
}

// 8.copy array pakai slice, tanpa "Mary" atau "Matt"
let newPeople = people.slice(2);

// 9.Redefine splice
people.splice(2, 1, "Elizabeth", "Artie");

// 10.Tambah "Bob"
let withBob = people.concat("Bob");

console.log("Final Result:", withBob);

// Object Excercises
let programming = {
  languages: ["JavaScript", "Python", "Ruby"],
  isChallenging: true,
  isRewarding: true,
  difficulty: 8,
  jokes: "http://stackoverflow.com/questions/234075/what-is-your-best-programmer-joke"
};

// 1.Go
programming.languages.push("Go");

// 2.mengubah difficulty jadi 7
programming["difficulty"] = 7;

// 3.menghapus jokes
delete programming.jokes;

// 4.menambah property isFun = true
programming.isFun = true;

// 5.menggunakan map() untuk list index + language
let langList = programming.languages.map((lang, index) => `${index} - ${lang}`);
console.log(langList);