// Soal 4

/*
Decomposition
1. Build a variabel called suku pertama
2. Build for loop
3. Bagi angka di indeks selanjutnya dengan indeks saat ini
4. Bandingkan apakah hasil bagi nya sama dengan suku pertama, jika tidak sama return false
5. di luar foor lopp kembalikan true
*/
function tentukanDeretGeometri(arr) {
  // you can only write your code here!
    let rasio = arr[1] / arr[0];

    for(let i = 2; i < arr.length; i++) {
        if(arr[i] / arr[i - 1] !== rasio ) return false;
    }

    return true;
}

// TEST CASES
console.log(tentukanDeretGeometri([1, 3, 9, 27, 81])); // true
console.log(tentukanDeretGeometri([2, 4, 8, 16, 32])); // true
console.log(tentukanDeretGeometri([2, 4, 6, 8])); // false
console.log(tentukanDeretGeometri([2, 6, 18, 54])); // true
console.log(tentukanDeretGeometri([1, 2, 3, 4, 7, 9])); // false

