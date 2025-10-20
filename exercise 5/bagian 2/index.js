import ambilDataUser from './ambilDataUser.js';

ambilDataUser();

// 1. Mengapa kita butuh .json() setelah fetch()?

// Kita butuh .json() setelah fetch() karena hasil fetch() awalnya berupa Response object (belum berupa data). Method .json() akan mengubah body response (yang masih berupa stream teks) menjadi JavaScript object/array sehingga bisa diolah lebih mudah.

// 2. Jika API gagal merespons, bagaimana cara menambahkan error handling?

// Jika API gagal merespons, kita bisa menambahkan error handling dengan .catch() di akhir Promise chaining, atau menggunakan try...catch bila pakai async/await.