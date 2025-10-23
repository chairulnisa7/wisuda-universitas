let selectedSeat = null;

// Saat kursi diklik
document.querySelectorAll('.seat').forEach(seat => {
  seat.addEventListener('click', () => {
    if (seat.classList.contains('booked')) return;

    if (selectedSeat) {
      selectedSeat.classList.remove('selected');
    }

    seat.classList.add('selected');
    selectedSeat = seat;

    const kursi = seat.dataset.seat;

    // Simpan ke input hidden
    document.getElementById('kursiTerpilih').value = kursi;

    // Update URL menggunakan PATH (bukan query)
    const basePath = window.location.origin + window.location.pathname.replace(/\/kursi\/[^\/]*/, '');
    const newUrl = basePath + '/kursi/' + kursi;
    window.history.pushState({}, '', newUrl);
  });
});

// Tangani submit form
document.getElementById('bookingForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const nama = document.getElementById('nama').value.trim();
  const nim = document.getElementById('nim').value.trim();
  const kursi = document.getElementById('kursiTerpilih').value;

  if (!nama || !nim || !kursi) {
    alert('Silakan lengkapi Nama, NIM, dan pilih kursi.');
    return;
  }

  // Tandai kursi sebagai booked
  selectedSeat.classList.remove('selected');
  selectedSeat.classList.add('booked');
  selectedSeat = null;

  // Reset form
  document.getElementById('bookingForm').reset();
  document.getElementById('kursiTerpilih').value = '';

  // Bersihkan URL kembali ke /pemesanan
  const cleanUrl = window.location.origin + window.location.pathname.replace(/\/kursi\/[^\/]*/, '');
  window.history.pushState({}, '', cleanUrl);

  // Tampilkan surat pemesanan (jika ada elemen ticket)
const ticket = document.getElementById('ticket');
if (ticket) {
  ticket.style.display = 'block';
  ticket.innerHTML = `
    <h3>🎓 Surat Pemesanan Kursi Wisuda</h3>
    <p><strong>Nama:</strong> ${nama}</p>
    <p><strong>NIM:</strong> ${nim}</p>
    <p><strong>Nomor Kursi:</strong> ${kursi}</p>
    <p>Terima kasih telah melakukan pemesanan. Harap simpan surat ini sebagai bukti saat hari wisuda.</p>
    <button id="downloadBtn">Download Surat (PDF)</button>
  `;

  // Tambahkan fungsi download
  document.getElementById('downloadBtn').addEventListener('click', () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.text("🎓 Surat Pemesanan Kursi Wisuda", 20, 20);
    doc.text(`Nama: ${nama}`, 20, 40);
    doc.text(`NIM: ${nim}`, 20, 50);
    doc.text(`Nomor Kursi: ${kursi}`, 20, 60);
    doc.text("Harap bawa surat ini sebagai bukti pemesanan kursi wisuda.", 20, 80);

    doc.save(`Surat_Pemesanan_${nim}.pdf`);
  });
}

});
