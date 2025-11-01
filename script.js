
    let keranjang = [];

    function updateKeranjang() {
      const tbody = document.getElementById('keranjangBody');
      const totalHargaEl = document.getElementById('totalHarga');
      tbody.innerHTML = '';

      if (keranjang.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted">Belum ada produk di keranjang</td></tr>';
        totalHargaEl.textContent = 'Rp0';
        return;
      }

      let total = 0;
      keranjang.forEach((item, index) => {
        const totalItem = item.harga * item.jumlah;
        total += totalItem;

        const row = `
          <tr>
            <td>${item.nama}</td>
            <td>Rp${item.harga.toLocaleString()}</td>
            <td>${item.jumlah}</td>
            <td>Rp${totalItem.toLocaleString()}</td>
            <td>
              <button class="btn btn-danger btn-sm" onclick="hapusProduk(${index})">
                Hapus
              </button>
            </td>
          </tr>
        `;
        tbody.innerHTML += row;
      });

      totalHargaEl.textContent = 'Rp' + total.toLocaleString();
    }

    function tambahKeKeranjang(nama, harga, pid) {
      const qtyInput = document.querySelector(`.qtyInput[data-pid="${pid}"]`);
      const jumlah = Math.max(1, parseInt(qtyInput.value, 10) || 1);

      const existing = keranjang.find(item => item.nama === nama);
      if (existing) {
        existing.jumlah += jumlah;
      } else {
        keranjang.push({ nama, harga, jumlah });
      }

      updateKeranjang();
      alert(`${jumlah}x ${nama} berhasil ditambahkan ke keranjang!`);
    }

    function hapusProduk(index) {
      if (confirm('Yakin ingin menghapus produk ini dari keranjang?')) {
        keranjang.splice(index, 1);
        updateKeranjang();
      }
    }
    function checkout() {
      if(keranjang.length === 0) {
        alert("Keranjang masi kosong tolong pilih produk terlebih dahulu!");
        return;
      }
      let total=0;
      keranjang.forEach(item => {
        total += item.harga*item.jumlah;
      });
      const konfirmasi = confirm(`Total belanja kamu Rp${total.toLocaleString()}. Lanjutkan ke pembayaran?`);
      if (konfirmasi) {
        alert("Terima kasih sudah berbelanja di Ngemil Aja! 🍩🛍️");
        keranjang = [];
        updateKeranjang();
      }
    }
    
    updateKeranjang();