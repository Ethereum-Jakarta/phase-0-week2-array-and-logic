function pasanganTerbesar(num) {
  // you can only write your code here!
  let num_ = String(num).split("");
  let arr = [];
  for (let i = 0; i < num_.length - 1; i++) {
    arr.push(num_[i] + num_[i + 1]);
  }
  arr.map((e) => Number(e));
  return Math.max(...arr);
}

// TEST CASES
console.log(pasanganTerbesar(641573)); // 73
console.log(pasanganTerbesar(12783456)); // 83
console.log(pasanganTerbesar(910233)); // 91
console.log(pasanganTerbesar(71856421)); // 85
console.log(pasanganTerbesar(79918293)); // 99
