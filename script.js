// Fungsi ini dipanggil saat tombol "Proses" di halaman admin diklik
function hitungTotal(){

    // 1. MENGAMBIL NILAI QTY DAN HARGA DARI INPUT
    // Mengambil nilai dari input jumlah porsi (qty) dan mengubah ke angka
    var qty = parseFloat(document.getElementById("qty").value) || 0;
    // Mengambil nilai dari input harga per porsi dan mengubah ke angka
    var harga = parseFloat(document.getElementById("harga").value) || 0;

    // 2. MENGHITUNG TOTAL BAYAR
    // Rumus total bayar = jumlah porsi * harga per porsi
    var total = qty * harga;

    // 3. MENAMPILKAN HASIL DI HALAMAN
    // Mengambil elemen dengan id "hasil" dan mengisi teksnya dengan nilai total
    document.getElementById("hasil").innerText = "Rp " + total;
}
