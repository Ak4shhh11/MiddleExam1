// chessChecker.js
function cekSkak(board) {
    let posisiR = [];
    let posisiK = null;

    // Cari posisi R dan K
    for (let i = 0; i < board.length; i++) {
        for (let j = 0; j < board[i].length; j++) {
            if (board[i][j] === "R") posisiR.push([i, j]);
            if (board[i][j] === "K") posisiK = [i, j];
        }
    }

    // Periksa apakah ada Rook yang bisa menyerang King
    for (let [r, c] of posisiR) {
        // Cek arah horizontal ke kanan
        for (let x = c + 1; x < board.length; x++) {
            if (board[r][x] === "R") break; // Ada benteng lain
            if (board[r][x] === "K") return "SKAK!";
            if (board[r][x] !== ".") break;
        }

        // Cek arah horizontal ke kiri
        for (let x = c - 1; x >= 0; x--) {
            if (board[r][x] === "R") break;
            if (board[r][x] === "K") return "SKAK!";
            if (board[r][x] !== ".") break;
        }

        // Cek arah vertikal ke bawah
        for (let y = r + 1; y < board.length; y++) {
            if (board[y][c] === "R") break;
            if (board[y][c] === "K") return "SKAK!";
            if (board[y][c] !== ".") break;
        }

        // Cek arah vertikal ke atas
        for (let y = r - 1; y >= 0; y--) {
            if (board[y][c] === "R") break;
            if (board[y][c] === "K") return "SKAK!";
            if (board[y][c] !== ".") break;
        }
    }

    return "Aman";
}

module.exports = { cekSkak };
