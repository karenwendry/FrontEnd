helloWorld.js
import helloWorld from './helloWorld.js';

async function messages() {
  const msg = await helloWorld();
  console.log(msg);
}

messages();

// 1. Mengapa kita perlu menambahkan await di dalam messages?

// Kita perlu menambahkan await di dalam messages supaya program menunggu Promise dari helloWorld() selesai dulu (2 detik) sebelum nilai hasilnya ("Hello World!") dipakai. 

// 2. Apa yang terjadi jika await dihapus?

// Jika await dihapus, msg akan berisi Promise object (bukan hasilnya), jadi yang tampil di console adalah Promise { <pending> } bukan "Hello World!".

// 3. Mengapa kita perlu menggunakan export dan import di sini?

// Kita perlu menggunakan export dan import agar function helloWorld bisa dipakai di file lain (messages.js), karena JavaScript membagi kode ke dalam modul-modul, dan cara resminya untuk berbagi fungsi antar file adalah lewat mekanisme export dan import.
