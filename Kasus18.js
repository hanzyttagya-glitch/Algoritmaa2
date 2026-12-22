const prompt = require('prompt-sync')();

let angka1 = Number(prompt('Masukan Angka 1 (+) : '))
let angka2 = Number(prompt('Masukan Angka 2 (+) : '))

const romawiPuluhan = [' ', 'X', 'XX', 'XXX', 'XL', 'L', 'LX', 'LXX', 'LXXX', 'XC']
const romawiSatuan = [' ', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX']

if (
    Number.isInteger(angka1) &&
    Number.isInteger(angka2) &&
    angka1 >= 0 && angka1 <= 9 &&
    angka2 >= 0 && angka2 <= 9
) {
    let hasil = (romawiPuluhan[angka1] + romawiSatuan[angka2]).trim()
    console.log(hasil)
} else {
    console.log('Masukan angka digit dari 0 sampai 9')
}

