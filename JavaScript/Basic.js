// Alert berfungsi untuk memberikan suatu pop-up saat website terbuka
alert('Welcome To Javascript');

// Console.Log akan muncul pada console browser
console.log('Console Log Berfungsi Untuk Melakukan Troubleshooting dan Debugging pada Fitur Website')

// Prompt berfungsi untuk memunculkan pop-up, tetapi harus menginput data terlebih dahulu
prompt("Masukan Nama Anda!")
alert("Thanks")

// Variable berfungsi untuk menyimpan data yang dapat berubah selama program dijalankan

// Variable pada Javascript ada beberapa jenis

// 1. "var", variable ini dapat diubah dan berubah-ubah oleh variable lain (Redeklarasi dan BIsa Diupdate)
var usia = 16 // Variable Awal
var usia = 30 // Variable Baru
console.log("Usia Kamu Adalah :", "" + usia) // Log Untuk Var 


// 2. "const", variable ini tidak dapat diubah atau diupdate dengan variable yang sama (Non-Redeklarasi dan Tidak Bisa Diupdate)
const kelas = 11 // Variable Awal
// kelas = 12 Error 
console.log("Kamu Kelas :" , "" + kelas)
// Tetapi Variable ini dapat terupdate jika tipe datanya berupa object
const bio = {name: "Mario", umur:"16"} // Variable Awal Terdiri Atas 2 Var Didalamnya
bio.name = "Leonard" // Ini akan mengganti variable "name" didalam
console.log(bio.name + " " + bio.umur)


// "let", variable ini sama seperti "var" (Non-Redeklarasi dan BIsa Diupdate)
let hari = "Senin"
// let hari = "Selasa" (Baris ini akan error karena let tidak dapat diredeklarasi)
hari = "Sabtu" // Tetapi "let" dapat diupdate
console.log("Hari ini adalah hari :" + " " + hari)

// Memunculkan Usia Diprompt
let usia1 = prompt("Masukan Usia : ")
alert("Usia kamu adalah" + " " + usia1)

// Tipe Data 
let nama = "Mario Leonard Salim"
let usia2 = 16
let tinggiBadan = 175.5
let nilai 
let hoki = null
alert(`Nama Kamu ${nama} Usia Kamu ${usia2} Tinggi Badan Kamu ${tinggiBadan} Nilai Kamu ${nilai} Tingkat Kehokian Kamu ${hoki}`)






//  Soal Matematika 
a = 2
b = 3

c = a + b;
console.log(c)