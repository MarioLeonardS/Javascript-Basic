// Default Parameter
// Kita tahu bahwa parameter adalah optional
// Kita bisa memberikan nilai default kepada parameter jika data yang dikirimkan kosong/undefined

function fungsi(nama, gender = "UNKNOWN") {
  const identitas = console.log(nama, gender);
  return identitas;
}

const identitasFull = fungsi("Mario Leonard Salim");
console.log(identitasFull);
