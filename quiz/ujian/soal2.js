/*
## Soal 2
```js
/*
Diberikan sebuah function mengelompokkanAngka(arr) yang menerima satu parameter berupa array yang berisi angka-angka. 
Function akan me-return array multidimensi dimana array tersebut berisikan 3 kategori/kelompok:

kelompok pertama (baris pertama) merupakan angka-angka genap
kelompok ke-2 (baris ke-2) merupakan angka-angka ganjil
kelompok ke-3 (baris ke-3) merupakan angka-angka kelipatan 3
Contoh jika arr inputan adalah [45, 20, 21, 2, 7] maka output: [ [ 20, 2 ], [ 7 ], [ 45, 21 ] ]
*/

/*
Decomposotion
1. Buat sebuah penjaga jika input merupakan array kosing maka kembalikan 3 aeeay kosong
2. Buat sebuah perulangan for loop untuk memeriksa setiap deretan angka
3. Di dalam loop buat pengecekan apakah sebuah angka didalam array itu bilangan genap, ganjil atau kelipatan 3
4. sebelum measukan angka kedalam aray baru cek dulu apakah arraynya itu kosong atau engga, kalo arraynya kosong maka buat array baru dan kalo arraynya engga kosong tinggal masukin aja
5. kembaliin hasilnya
*/
function mengelompokkanAngka(arr) {
  // you can only write your code here!
  if(arr.length === 0) return[[], [], []];

  let result = [[], [], []];

  for(let i = 0; i < arr.length; i++) {
    if(arr[i] % 3 === 0) result[2].push(arr[i]);
    else if (arr[i] % 2 === 0) result[0].push(arr[i]); 
    else result[1].push(arr[i]);
  }
  
  return result;
}

// TEST CASES
console.log(mengelompokkanAngka([2, 4, 6])); // [ [2, 4], [], [6] ]
console.log(mengelompokkanAngka([1, 2, 3, 4, 5, 6, 7, 8, 9])); // [ [ 2, 4, 8 ], [ 1, 5, 7 ], [ 3, 6, 9 ] ]
console.log(mengelompokkanAngka([100, 151, 122, 99, 111])); // [ [ 100, 122 ], [ 151 ], [ 99, 111 ] ]
console.log(mengelompokkanAngka([])); // [ [], [], [] ]
