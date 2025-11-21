// =============================
// DATA MENU
// =============================
const menuData = [
    { id: 1, name: 'Burger Ayam', price: 50000, emoji: '🍔', desc: 'Burger dengan daging ayam' },
    { id: 2, name: 'Burger Beef', price: 60000, emoji: '🍔', desc: 'Burger premium dengan daging sapi' },
    { id: 3, name: 'Burger Cheese', price: 55000, emoji: '🧀', desc: 'Burger dengan keju lelehan' },
    { id: 4, name: 'Burger Double', price: 75000, emoji: '🍔', desc: 'Double patty burger' },
    { id: 5, name: 'Iced Tea', price: 15000, emoji: '🧋', desc: 'Teh dingin segar' },
    { id: 6, name: 'Juice Orange', price: 20000, emoji: '🧃', desc: 'Jus jeruk alami' },
    { id: 7, name: 'Coffee', price: 25000, emoji: '☕', desc: 'Kopi premium' },
    { id: 8, name: 'Milkshake', price: 30000, emoji: '🥛', desc: 'Milkshake cokelat' },
    { id: 9, name: 'Chocolate Cake', price: 35000, emoji: '🍰', desc: 'Kue cokelat' },
    { id: 10, name: 'Ice Cream', price: 20000, emoji: '🍦', desc: 'Es krim pilihan' },
    { id: 11, name: 'Brownies', price: 25000, emoji: '🍫', desc: 'Brownies lumer' },
    { id: 12, name: 'Donut', price: 15000, emoji: '🍩', desc: 'Donut segar' },
];

// =============================
// FORMAT RUPIAH
// =============================
function formatRp(num) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(num);
}

// =============================
// NAVIGASI HALAMAN 
// =============================
function changePage(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(page).classList.add('active');

    // Render menu ketika masuk ke halaman menu
    if (page === "menu") {
        renderMenu();
    }

    // Update nav button active
    document.querySelectorAll(".nav-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.page === page);
    });

    window.scrollTo(0, 0);
}

// =============================
// RENDER MENU HTML + CSS
// =============================
function renderMenu() {
    const container = document.getElementById('menuContainer');
    container.innerHTML = '';

    menuData.forEach(item => {
        const div = document.createElement('div');
        div.className = 'menu-item';
        div.innerHTML = `
            <div class="menu-item-emoji">${item.emoji}</div>
            <div class="menu-item-content">
                <div class="menu-item-name">${item.name}</div>
                <div class="menu-item-desc">${item.desc}</div>
                <div class="menu-item-footer">
                    <span class="menu-item-price">${formatRp(item.price)}</span>
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

// =============================
// EVENT LISTENER UNTUK TOMBOL NAVBAR
// =============================
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        changePage(btn.dataset.page);
    });
});
