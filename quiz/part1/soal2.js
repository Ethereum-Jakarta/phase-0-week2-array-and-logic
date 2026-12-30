let input = [
  "0001",
  "Roman Alamsyah ",
  "Bandar Lampung",
  "21/05/1989",
  "Membaca",
];

const month = [
  "Januari",
  "Febuari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

function dataHandling2(input_) {
  input.splice(
    1,
    4,
    "Roman Alamsyah Elsharawy",
    "Provinsi Bandar Lampung",
    "21/05/1989",
    "Pria",
    "SMA Internasional Metro",
  );
  const date = input_[3].split("/").reverse().join("-");
  let dateB = date.split("-");
  [dateB[1], dateB[2]] = [dateB[2], dateB[1]];
  console.log(
    input_,
    "\n",
    month[new Date(date).getMonth()],
    "\n",
    dateB,
    "\n",
    String(date.split("-").reverse().join("-")),
    "\n",
    input_.at(1).slice(0, 15),
  );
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
