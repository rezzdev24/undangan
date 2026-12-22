// Membuka undangan
function bukaUndangan() {
    document.getElementById("cover").style.display = "none";

    document.getElementById("undangan").style.display = "block";

    document.getElementById("musik").play();
}

// Countdown pernikahan
let tanggalAcara = new Date("2027-06-20T08:00:00+07:00").getTime();

function hitungMundur() {
    let sekarang = new Date().getTime();

    let selisih = tanggalAcara - sekarang;

    if (selisih <= 0) {
        document.getElementById("countdown").innerHTML =
            "Hari Bahagia Telah Tiba";
        return;
    }

    let hari = Math.floor(selisih / (1000 * 60 * 60 * 24));

    let jam = Math.floor(
        (selisih % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );

    let menit = Math.floor(
        (selisih % (1000 * 60 * 60)) / (1000 * 60)
    );

    let detik = Math.floor(
        (selisih % (1000 * 60)) / 1000
    );

    document.getElementById("countdown").innerHTML =
        hari + " Hari " +
        jam + " Jam " +
        menit + " Menit " +
        detik + " Detik";
}

hitungMundur();
setInterval(hitungMundur, 1000);

// Mengirim ucapan
function kirimUcapan() {
    let nama = document.getElementById("nama").value;
    let pesan = document.getElementById("pesan").value;

    if (nama == "" || pesan == "") {
        alert("Nama dan ucapan harus diisi!");
        return;
    }

    let ucapan = document.createElement("div");

    ucapan.className = "card p-3 mb-3";
    ucapan.textContent = nama + ": " + pesan;

    document.getElementById("hasilUcapan").prepend(ucapan);

    document.getElementById("nama").value = "";
    document.getElementById("pesan").value = "";
}