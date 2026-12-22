const prompt = require('prompt-sync')();

let jam = Number(prompt('Masukan jumlah jam kerja dalam seminggu : '))

const JAM_NORMAL = 48 * 2000 

let JAM_LEMBUR;
let TOTAL_UPAH;
if (jam > 48) {
    JAM_LEMBUR = (jam - 48) * 3000
    JAM_LEMBUR = (jam - 48) * 3000 
    TOTAL_UPAH = JAM_NORMAL + JAM_LEMBUR
    }
else {
    TOTAL_UPAH = jam * 2000
    }

console.log(`Total upah : ${TOTAL_UPAH}`)