// Soal 4

/*
Decompostition
1. nested loop
2.variabel pasangan terbesar
3. pengecekan apakah suatau angka merupakan pasangan terbesar
4. kembalikan hasilnya

Alogittma
*/

function pasanganTerbesar(num) {
  // you can only write your code here!
  let numStr = String(num);
  let terbesar = 0;

  for(let i = 0; i < numStr.length - 1; i++) {
        let pasanganTerbesarBaru = `${numStr[i]}${numStr[i + 1]}`;

        if(Number(pasanganTerbesarBaru) > terbesar) {
            terbesar = Number(pasanganTerbesarBaru);
        }
    
  }
  return terbesar;
}

// TEST CASES
console.log(pasanganTerbesar(641573)); // 73
console.log(pasanganTerbesar(12783456)); // 83
console.log(pasanganTerbesar(910233)); // 91
console.log(pasanganTerbesar(71856421)); // 85
console.log(pasanganTerbesar(79918293)); // 99