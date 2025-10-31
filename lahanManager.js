// lahanManager.js
function hitungLahan(lahan) {
    let totalSubur = 0;
    let barisLayak = 0;

    for (let i = 0; i < lahan.length; i++) {
        let baris = lahan[i];
        let jumlahSubur = baris.filter(status => status === "subur").length;
        let persentase = (jumlahSubur / baris.length) * 100;

        if (persentase >= 50) {
            barisLayak++; // Baris ini cocok untuk ditanami
        } else {
            // Ubah seluruh baris jadi 'kering' karena tidak memenuhi syarat
            lahan[i] = baris.map(() => "kering");
        }

        totalSubur += jumlahSubur;
    }

    return { totalSubur, barisLayak };
}

module.exports = { hitungLahan };
