// main.js
const { hitungLahan } = require("./modules/lahanManager");
const { cekCuaca } = require("./modules/cuacaChecker");

// Data input
const lahan = [
    ["subur", "kering", "subur", "subur"],
    ["tandus", "kering", "kering", "subur"],
    ["subur", "subur", "subur", "kering"],
    ["kering", "kering", "kering", "kering"]
];

const weatherData = {
    temperature: 28, // derajat Celsius
    humidity: 65,    // %
    windSpeed: 12    // km/h
};

// Jalankan perhitungan
const hasilLahan = hitungLahan(lahan);
const hasilCuaca = cekCuaca(weatherData);

// Output akhir
console.log(`Total petak subur: ${hasilLahan.totalSubur}`);
console.log(`Total petak yang ditanami: ${hasilLahan.barisLayak * lahan[0].length}`);
console.log(hasilCuaca);


// =================== Soal 2 ===================
const { cekSkak } = require("./modules/chessChecker");

const board = [
    [".", ".", ".", ".", ".", ".", ".", "."],
    [".", ".", ".", ".", ".", ".", ".", "."],
    [".", ".", ".", ".", ".", ".", ".", "."],
    [".", ".", ".", "R", ".", ".", ".", "."],
    [".", ".", ".", ".", ".", ".", ".", "."],
    [".", ".", ".", ".", "K", ".", ".", "."],
    [".", ".", ".", ".", ".", ".", ".", "."],
    [".", ".", ".", ".", ".", ".", ".", "."]
];

console.log("\nHasil papan catur:");
console.log(cekSkak(board));
