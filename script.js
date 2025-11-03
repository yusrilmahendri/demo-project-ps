let data = JSON.parse(localStorage.getItem('crudData')) || [];
let editIndex = -1;
let todayAdded = 0;
let totalEdits = 0;

const form = document.getElementById('dataForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const dataTable = document.getElementById('dataTable');
const cancelBtn = document.getElementById('cancelBtn');
const formTitle = document.getElementById('formTitle');
const submitText = document.getElementById('submitText');

// Calculate total price
function calculateTotal() {
    const psSelect = document.querySelector('.form-control:nth-of-type(2)');
    const durationSelect = document.querySelector('.form-control:nth-of-type(3)');
    const stikCheckbox = document.getElementById('stik');
    const headsetCheckbox = document.getElementById('headset');
    const psPlusCheckbox = document.getElementById('psplus');
    
    let total = 0;
    
    // PS Price (dummy)
    if (psSelect && psSelect.value) {
        const psNumber = parseInt(psSelect.value);
        total += psNumber * 10000; // Base price
    }
    
    // Duration price (dummy)
    if (durationSelect && durationSelect.value) {
        const hours = parseInt(durationSelect.value);
        total += hours * 5000;
    }
    
    // Accessories
    if (stikCheckbox && stikCheckbox.checked) total += 5000;
    if (headsetCheckbox && headsetCheckbox.checked) total += 3000;
    if (psPlusCheckbox && psPlusCheckbox.checked) total += 10000;
    
    // Update display
    const totalValue = document.querySelector('.total-value');
    if (totalValue) {
        totalValue.textContent = `Rp ${total.toLocaleString('id-ID')}`;
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Calculate on change
    const form = document.getElementById('rentalForm');
    if (form) {
        form.addEventListener('change', calculateTotal);
        
        // Form submit
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const agreement = document.getElementById('agreement');
            if (!agreement.checked) {
                Swal.fire({
                    icon: 'warning',
                    title: 'Perhatian!',
                    text: 'Anda harus menyetujui aturan sewa terlebih dahulu',
                    confirmButtonColor: '#0d6efd'
                });
                return;
            }
            
            Swal.fire({
                icon: 'success',
                title: 'Pesanan Berhasil!',
                text: 'Pesanan sewa PS Anda telah dikonfirmasi',
                confirmButtonColor: '#0d6efd'
            }).then(() => {
                form.reset();
                calculateTotal();
            });
        });
        
        // Reset
        form.addEventListener('reset', function() {
            setTimeout(() => {
                calculateTotal();
            }, 100);
        });
    }
    
    // Initial calculation
    calculateTotal();
});

// Welcome message
Swal.fire({
    title: 'Selamat Datang!',
    text: 'PS Rental - Sewa PS Favoritmu',
    icon: 'success',
    timer: 2000,
    showConfirmButton: false,
    position: 'top-end',
    toast: true
});

// Add to cart
document.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', function() {
        Swal.fire({
            icon: 'success',
            title: 'Ditambahkan ke Keranjang!',
            text: 'Game berhasil ditambahkan',
            timer: 1500,
            showConfirmButton: false,
            position: 'top-end',
            toast: true
        });
    });
});

// Delete product
document.querySelectorAll('.btn-delete-product').forEach(btn => {
    btn.addEventListener('click', function() {
        Swal.fire({
            title: 'Hapus Game?',
            text: "Game akan dihapus dari katalog!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Ya, Hapus!',
            cancelButtonText: 'Batal'
        }).then((result) => {
            if (result.isConfirmed) {
                this.closest('.product-card').style.animation = 'fadeOut 0.5s ease';
                setTimeout(() => {
                    this.closest('.product-card').remove();
                }, 500);
                Swal.fire({
                    icon: 'success',
                    title: 'Terhapus!',
                    text: 'Game berhasil dihapus',
                    timer: 1500,
                    showConfirmButton: false
                });
            }
        });
    });
});

// Welcome Animation dengan SweetAlert2
document.addEventListener('DOMContentLoaded', function() {
    Swal.fire({
        title: '🎮 Selamat Datang!',
        html: '<p style="font-size: 1.1rem; color: #6b7280;">Di <strong style="color: #ec4899;">PS Rental & Store</strong></p><p style="color: #8b5cf6; margin-top: 10px;">Your Gaming Paradise Awaits!</p>',
        icon: 'success',
        timer: 3000,
        timerProgressBar: true,
        showConfirmButton: false,
        position: 'top-end',
        toast: false,
        background: 'linear-gradient(135deg, #ffffff 0%, #f3e8ff 100%)',
        customClass: {
            popup: 'animated-popup'
        }
    });
});

// Add to Cart Function
function addToCart(gameName) {
    Swal.fire({
        title: '🛒 Berhasil Ditambahkan!',
        html: `<p style="font-size: 1.1rem;"><strong style="color: #ec4899;">${gameName}</strong> telah ditambahkan ke keranjang</p>`,
        icon: 'success',
        confirmButtonText: '<i class="fas fa-check"></i> OK',
        showCancelButton: true,
        cancelButtonText: '<i class="fas fa-shopping-cart"></i> Lihat Keranjang',
        confirmButtonColor: '#ec4899',
        cancelButtonColor: '#8b5cf6',
        timer: 2000,
        timerProgressBar: true,
        customClass: {
            confirmButton: 'custom-confirm-btn',
            cancelButton: 'custom-cancel-btn'
        }
    }).then((result) => {
        if (result.dismiss === Swal.DismissReason.cancel) {
            Swal.fire({
                title: '🛍️ Keranjang Belanja',
                html: `
                    <div style="text-align: left; padding: 20px;">
                        <p><i class="fas fa-gamepad" style="color: #ec4899;"></i> <strong>${gameName}</strong></p>
                        <p style="margin-top: 15px; color: #6b7280;">Total: <strong style="color: #ec4899; font-size: 1.3rem;">Rp 899.000</strong></p>
                    </div>
                `,
                icon: 'info',
                confirmButtonText: '<i class="fas fa-credit-card"></i> Checkout',
                confirmButtonColor: '#ec4899'
            });
        }
    });
}

// Delete Product Function
function deleteProduct(gameName) {
    Swal.fire({
        title: '⚠️ Hapus Game?',
        html: `<p style="font-size: 1.1rem;">Apakah Anda yakin ingin menghapus <strong style="color: #ef4444;">${gameName}</strong>?</p><p style="color: #6b7280; margin-top: 10px;">Tindakan ini tidak dapat dibatalkan!</p>`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ef4444',
        cancelButtonColor: '#6b7280',
        confirmButtonText: '<i class="fas fa-trash"></i> Ya, Hapus!',
        cancelButtonText: '<i class="fas fa-times"></i> Batal',
        customClass: {
            confirmButton: 'custom-delete-btn',
            cancelButton: 'custom-cancel-btn'
        }
    }).then((result) => {
        if (result.isConfirmed) {
            // Animation untuk menghapus card
            const cards = document.querySelectorAll('.product-card');
            cards.forEach(card => {
                if(card.querySelector('.product-name').textContent.includes(gameName)) {
                    card.style.animation = 'fadeOut 0.5s ease';
                    setTimeout(() => {
                        card.remove();
                    }, 500);
                }
            });

            Swal.fire({
                title: '✅ Terhapus!',
                html: `<p style="font-size: 1.1rem;"><strong style="color: #ef4444;">${gameName}</strong> berhasil dihapus dari katalog</p>`,
                icon: 'success',
                timer: 2000,
                timerProgressBar: true,
                showConfirmButton: false,
                position: 'top-end',
                toast: true,
                background: 'linear-gradient(135deg, #fef2f2 0%, #ffffff 100%)'
            });
        }
    });
}

// Search functionality
const searchInput = document.querySelector('.search-input');
if (searchInput) {
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const rows = document.querySelectorAll('.data-table tbody tr');
        
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(searchTerm) ? '' : 'none';
        });
    });
}

// Entries select
const entriesSelect = document.querySelector('.entries-select');
if (entriesSelect) {
    entriesSelect.addEventListener('change', function() {
        Swal.fire({
            title: 'Mengubah Jumlah Data',
            text: `Menampilkan ${this.value} data per halaman`,
            icon: 'info',
            timer: 1500,
            showConfirmButton: false
        });
    });
}

// Form submit
form.addEventListener('submit', function(e) {
    e.preventDefault();

    const newData = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim()
    };

    if (editIndex === -1) {
        data.push(newData);
        todayAdded++;
        Swal.fire({
            icon: 'success',
            title: 'Added!',
            text: 'Data has been added successfully',
            timer: 1500,
            showConfirmButton: false
        });
    } else {
        data[editIndex] = newData;
        totalEdits++;
        editIndex = -1;
        formTitle.innerHTML = '<i class="fas fa-user-plus"></i> Add New Data';
        submitText.textContent = 'SAVE DATA';
        cancelBtn.style.display = 'none';
        Swal.fire({
            icon: 'success',
            title: 'Updated!',
            text: 'Data has been updated successfully',
            timer: 1500,
            showConfirmButton: false
        });
    }

    localStorage.setItem('crudData', JSON.stringify(data));
    renderTable();
    form.reset();
});

// Edit data
function editData(index) {
    editIndex = index;
    const item = data[index];
    nameInput.value = item.name;
    emailInput.value = item.email;
    phoneInput.value = item.phone;
    formTitle.innerHTML = '<i class="fas fa-edit"></i> Edit Data';
    submitText.textContent = 'UPDATE DATA';
    cancelBtn.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Delete data
function deleteData(index) {
    Swal.fire({
        title: 'Are you sure?',
        text: "You won't be able to revert this!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
        if (result.isConfirmed) {
            data.splice(index, 1);
            localStorage.setItem('crudData', JSON.stringify(data));
            renderTable();
            Swal.fire({
                icon: 'success',
                title: 'Deleted!',
                text: 'Your data has been deleted.',
                timer: 1500,
                showConfirmButton: false
            });
        }
    });
}

// Cancel edit
cancelBtn.addEventListener('click', function() {
    editIndex = -1;
    formTitle.innerHTML = '<i class="fas fa-user-plus"></i> Add New Data';
    submitText.textContent = 'SAVE DATA';
    cancelBtn.style.display = 'none';
    form.reset();
});

// Initialize
renderTable();

// Form submit
const addGameForm = document.getElementById('addGameForm');
if (addGameForm) {
    addGameForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        Swal.fire({
            title: '⏳ Memproses...',
            html: '<p style="font-size: 1.1rem;">Menambahkan game ke database</p>',
            allowOutsideClick: false,
            didOpen: () => {
                Swal.showLoading();
            }
        });

        setTimeout(() => {
            Swal.fire({
                title: '🎉 Berhasil!',
                html: '<p style="font-size: 1.1rem;">Game berhasil ditambahkan ke katalog!</p>',
                icon: 'success',
                confirmButtonText: '<i class="fas fa-check"></i> OK',
                confirmButtonColor: '#ec4899'
            }).then(() => {
                window.location.href = 'index.html';
            });
        }, 1500);
    });
}

// Cart Button
const cartBtn = document.querySelector('.cart-btn');
if(cartBtn) {
    cartBtn.addEventListener('click', function() {
        Swal.fire({
            title: '🛍️ Keranjang Belanja Kosong',
            html: '<p style="font-size: 1.1rem; color: #6b7280;">Belum ada item di keranjang</p><p style="color: #8b5cf6; margin-top: 10px;">Yuk mulai belanja!</p>',
            icon: 'info',
            confirmButtonText: '<i class="fas fa-shopping-bag"></i> Mulai Belanja',
            confirmButtonColor: '#ec4899'
        });
    });
}

// Edit Transaction
function editTransaction(id) {
    Swal.fire({
        title: 'Edit Transaksi',
        html: `
            <div style="text-align: left;">
                <p><strong>No Transaksi:</strong> TRX00${id}</p>
                <p><strong>Kasir:</strong> ${id === 1 ? 'John Doe' : 'Jane Smith'}</p>
                <p><strong>Total:</strong> Rp ${id === 1 ? '150.000' : '250.000'}</p>
            </div>
        `,
        icon: 'info',
        showCancelButton: true,
        confirmButtonText: 'Simpan',
        cancelButtonText: 'Batal',
        confirmButtonColor: '#4f46e5',
        cancelButtonColor: '#6b7280'
    });
}

// Print Transaction
function printTransaction(id) {
    Swal.fire({
        title: 'Cetak Transaksi?',
        text: `Transaksi TRX00${id} akan dicetak`,
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Ya, Cetak',
        cancelButtonText: 'Batal',
        confirmButtonColor: '#4f46e5',
        cancelButtonColor: '#6b7280'
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire({
                title: 'Berhasil!',
                text: 'Transaksi sedang dicetak',
                icon: 'success',
                timer: 1500,
                showConfirmButton: false
            });
        }
    });
}
