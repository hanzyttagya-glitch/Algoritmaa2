const prompt = require('prompt-sync')();

console.log('Ketentuan (a <= b <= c)')
let a = Number(prompt('Masukan panjang sisi a : '))
let b = Number(prompt('Masukan panjang sisi b : '))
let c = Number(prompt('Masukan panjang sisi c : '))

let segitiga
if (a <= b && b <= c) {
    if ((a * a) + (b * b) === c * c) {
        segitiga = 'siku-siku'
    } else if (c * c < a * a + b * b) {
        segitiga = 'lancip'
    } else if (c * c > a * a + b * b) {
        segitiga = 'tumpul'
    }
} else {
    segitiga = 'tidak terdeteksi'
}

console.log(`
Dengan ketentuan;
Panjang a = ${a}
Panjang b = ${b}
Panjang c = ${c}`)
console.log(`Segitiga ini adalah segitiga ${segitiga}`)