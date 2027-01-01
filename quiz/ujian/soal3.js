// Soal 3

/*
diberikan sebuah function groupAnimals(animals) yang menerima satu parameter berupa array,
fungsi ini akan me-return array 2 dimensi

Decomposition
1. Buat sebuah array kosong bernama result
2. Buat sebuah for loop untuk mengecek deretan strung satu persatu
3. 
*/
function groupAnimals(animals) {
  // you can only write your code here!
    animals.sort();
  let result = [];

 for(let i = 0; i < animals.length; i++) {
        const lastGroup = result[result.length - 1];
    if(lastGroup !== undefined && lastGroup[0][0] === animals[i][0]) {
        lastGroup.push(animals[i]);
    } else {
        result.push([animals[i]]);
    }
 }

  return result;
}

// TEST CASES
console.log(groupAnimals(['cacing', 'ayam', 'kuda', 'anoa', 'kancil']));
// [ ['ayam', 'anoa'], ['cacing'], ['kuda', 'kancil'] ]
console.log(groupAnimals(['cacing', 'ayam', 'kuda', 'anoa', 'kancil', 'unta', 'cicak' ]));
// [ ['ayam', 'anoa'], ['cacing', 'cicak'], ['kuda', 'kancil'], ['unta'] ]
