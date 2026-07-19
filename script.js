// ==========================
// DATA SOAL
// ==========================

const soal = [

{
pertanyaan:"1. Berapa hasil 5 + 7?",
jawaban:"12"
},

{
pertanyaan:"2. Berapa hasil 9 × 6?",
jawaban:"54"
},

{
pertanyaan:"3. Berapa hasil 20 ÷ 4?",
jawaban:"5"
},

{
pertanyaan:"4. Berapa hasil 15 - 8?",
jawaban:"7"
},

{
pertanyaan:"5. Berapa hasil 8 × 8?",
jawaban:"64"
},

{
pertanyaan:"6. Berapa hasil 100 ÷ 10?",
jawaban:"10"
},

{
pertanyaan:"7. Berapa hasil 14 + 9?",
jawaban:"23"
},

{
pertanyaan:"8. Berapa hasil 30 - 17?",
jawaban:"13"
},

{
pertanyaan:"9. Berapa hasil 12 × 5?",
jawaban:"60"
},

{
pertanyaan:"10. Berapa hasil 81 ÷ 9?",
jawaban:"9"
},

{
pertanyaan:"11. Berapa hasil 25 + 18?",
jawaban:"43"
},

{
pertanyaan:"12. Berapa hasil 70 - 29?",
jawaban:"41"
},

{
pertanyaan:"13. Berapa hasil 7 × 9?",
jawaban:"63"
},

{
pertanyaan:"14. Berapa hasil 64 ÷ 8?",
jawaban:"8"
},

{
pertanyaan:"15. Berapa hasil 45 + 36?",
jawaban:"81"
}

];

// ==========================
// VARIABEL
// ==========================

let nomor = 0;

let nilai = 0;

let jawabanUser = new Array(soal.length).fill("");

let waktu = 900; // 15 menit

// ==========================
// MENAMPILKAN SOAL
// ==========================

function tampilkanSoal() {

    document.getElementById("soal").innerHTML =
        soal[nomor].pertanyaan;

    document.getElementById("nomorSoal").innerHTML =
        "Soal " + (nomor + 1) + " dari " + soal.length;

    document.getElementById("jawaban").value =
        jawabanUser[nomor];

    let persen = ((nomor + 1) / soal.length) * 100;

    document.getElementById("progressBar").style.width =
        persen + "%";

    document.getElementById("prev").disabled =
        (nomor === 0);

}

// ==========================
// TOMBOL SELANJUTNYA
// ==========================

function selanjutnya() {

    jawabanUser[nomor] =
        document.getElementById("jawaban").value;

    if (nomor < soal.length - 1) {

        nomor++;

        tampilkanSoal();

    } else {

        selesaiKuis();

    }

}

// ==========================
// TOMBOL SEBELUMNYA
// ==========================

function sebelumnya() {

    jawabanUser[nomor] =
        document.getElementById("jawaban").value;

    if (nomor > 0) {

        nomor--;

        tampilkanSoal();

    }

}

// ==========================
// TIMER
// ==========================

function mulaiTimer(){

let menit;
let detik;

setInterval(function(){

menit = Math.floor(waktu / 60);

detik = waktu % 60;

if(detik < 10){
detik = "0" + detik;
}

document.getElementById("timer").innerHTML =
"Sisa Waktu : " + menit + ":" + detik;

if(waktu <= 0){

selesaiKuis();

}

waktu--;

},1000);

}

// ==========================
// SELESAI KUIS
// ==========================

function selesaiKuis(){

jawabanUser[nomor] =
document.getElementById("jawaban").value;

nilai = 0;

for(let i=0;i<soal.length;i++){

if(
jawabanUser[i]
.trim()
.toLowerCase() ===
soal[i]
.jawaban
.toLowerCase()
){

nilai++;

}

}

document.querySelector(".card").style.display="none";

document.getElementById("hasil").style.display="block";

document.getElementById("nilai").innerHTML =
"Jawaban Benar : "
+ nilai +
" dari "
+ soal.length +
"<br><br>Nilai : "
+ ((nilai/soal.length)*100).toFixed(0);

}

// ==========================
// ULANG KUIS
// ==========================

function ulangKuis(){

nomor = 0;

nilai = 0;

waktu = 900;

jawabanUser = new Array(soal.length).fill("");

document.querySelector(".card").style.display="block";

document.getElementById("hasil").style.display="none";

tampilkanSoal();

}

// ==========================
// MULAI
// ==========================

tampilkanSoal();

mulaiTimer();