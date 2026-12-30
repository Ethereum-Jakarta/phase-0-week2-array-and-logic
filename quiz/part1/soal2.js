/*
## Soal 2 
pada soal yg kedua, kalian harus belajar method `splice`, `slice`, `join`, 'split', dan lainnya
```js
let input = ["0001", "Roman Alamsyah ", "Bandar Lampung", "21/05/1989", "Membaca"];

function dataHandling(input) {

}

dataHandling2(input);

/**
 * keluaran yang diharapkan (pada console)
 *
 * ["0001", "Roman Alamsyah Elsharawy", "Provinsi Bandar Lampung", "21/05/1989", "Pria", "SMA Internasional Metro"]
 * Mei
 * ["1989", "21", "05"]
 * 21-05-1989
 * Roman Alamsyah //batasi hanya 15 karakter saja pada array elemen ke 2
 */


/*
Decomposition
1. Builad a function called data handling()
2. Use splice() method for changing arry 
3. use split() method for change a strig to array
4. use revers() method for 

*/


function dataHandling2(input) {

    // Mengubah array
    input.splice(1, 4, "Roman Alamsyah Elsharawy", "Provinsi Bandar Lampung", "21/05/1989", "Pria", "SMA Internasional Metro");
    console.log(input);

    //Menampilkan bulan mei
    let tannggal = input[3].split('/');

    switch((tannggal[1])) {
        case "01":
            console.log("January");
            break;
        case "02":
            console.log("February");
            break;
        case "03":
            console.log("Maret");
            break;
        case "04":
            console.log("April");
            break;
        case "05":
            console.log("Mei");
            break;
        case "06":
            console.log("Juni");
            break;
        case "07":
            console.log("Juli");
            break;
        case "08":
            console.log("Agustus");
            break;
        case "09":
            console.log("September");
            break;
        case "10":
            console.log("Oktober");
            break;
        case "11":
            console.log("November");
            break;
        case "12":
            console.log("Desember");
            break;
        default:
            break;
    }

    // Membalikan array
    let reverseArray = [...tannggal].reverse();
    console.log(reverseArray);

    //Menggabungkan Array menjadi string
    console.log(tannggal.join('-'))

    // Mengambil nilai dan membatasinya hanya 15 karakter;
    console.log(input[1].slice(0, 15));


}

let input = ["0001", "Roman Alamsyah ", "Bandar Lampung", "21/05/1989", "Membaca"];
dataHandling2(input);