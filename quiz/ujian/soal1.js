/*

## Soal 1
```js
/*
Diberikan sebuah function targetTerdekat(arr) yang menerima satu parameter berupa array yang terdiri dari karakter. 
Function akan me-return jarak spasi antar karakter 'o' dengan karakter 'x' yang terdekat. 
Contoh, jika arr adalah ['x', ' ', 'o', ' ', ' ', 'x'], maka jarak terdekat dari 'o' ke 'x' adalah 2. 
Jika tidak ditemukan 'x' sama sekali, function akan me-return nilai 0.
*/

/*
DECOMPOSITION
1. Cek diawal jika didalam array tidak adak karakter 'x' maka langsung return 0!
2. cek apakah sebuah elemen array dari suatu indeks itu x atau o dan simpan lokasi indeksnya
3. buat sebuah variabel yang nantinya akan menyimpan jarak terdekat antara x dan o dan simpan angka 0 sebagai defaut value dari variabelnya
4. 

*/
function targetTerdekat(arr) {
  // you can only write your code here!
    if(!arr.includes(`x`)) return 0;
    let jarakTerdekat = Infinity;
     let lokasiO = -1;
    let lokasiX= -1;
    
    for(let i = 0; i < arr.length; i++) {
       
        if(arr[i] === 'x') lokasiX = i;
        else if (arr[i] === 'o') lokasiO = i;

        if(lokasiO !== -1 && lokasiX !== -1) {
            let jarakTemuan = Math.abs(lokasiX - lokasiO);
            if( jarakTemuan < jarakTerdekat) jarakTerdekat = jarakTemuan;
    }

    }
    if(jarakTerdekat === Infinity) {
        return 0;
    }

    return jarakTerdekat;
}

// TEST CASES
console.log(targetTerdekat([' ', ' ', 'o', ' ', ' ', 'x', ' ', 'x'])); // 3
console.log(targetTerdekat(['o', ' ', ' ', ' ', 'x', 'x', 'x'])); // 4
console.log(targetTerdekat(['x', ' ', ' ', ' ', 'x', 'x', 'o', ' '])); // 1
console.log(targetTerdekat([' ', ' ', 'o', ' '])); // 0
console.log(targetTerdekat([' ', 'o', ' ', 'x', 'x', ' ', ' ', 'x'])); // 2
console.log(targetTerdekat([' ', 'o', ' ', 'x', 'x', 'o', ' ', 'x'])); // 1
