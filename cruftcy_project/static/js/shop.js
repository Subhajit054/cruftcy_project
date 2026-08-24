/* --- CRUFTCY MASTER SHOP LOGIC (INR VERSION) --- */

const products = [
    { id: 1, name: "Silk Bamboo Vase", price: 6500, img: "item-1.jpg", maker: "Amara (Assam)", cat: "bamboo", desc: "Hand-polished and treated with organic silk extracts." },
    { id: 2, name: "Desert Earth Chair", price: 18500, img: "item-2.jpg", maker: "Kiran (Rajasthan)", cat: "furniture", desc: "Woven using sun-dried desert grass and upcycled iron." },
    { id: 3, name: "Hand-Crusted Clay Bowl", price: 2200, img: "item-3.jpg", maker: "Dev (Kutch)", cat: "clay", desc: "Fired in an open-pit kiln for a unique smoky texture." },
    { id: 4, name: "Heritage Brass Lamp", price: 9800, img: "item-4.jpg", maker: "Sita (Varanasi)", cat: "jewelry", desc: "Cast from recycled brass collected from village temples." },
    { id: 5, name: "Organic Jute Rug", price: 12500, img: "item-5.jpg", maker: "Raj (West Bengal)", cat: "textile", desc: "Naturally dyed with indigo and madder root." },
    { id: 6, name: "Aged Terracotta Pot", price: 1800, img: "item-6.jpg", maker: "Amit (Tamil Nadu)", cat: "clay", desc: "Breathable clay that develops a natural patina." },
    { id: 7, name: "Artisan Leather Bag", price: 7500, img: "item-7.jpg", maker: "Zoya (Kanpur)", cat: "bags", desc: "Eco-friendly vegan leather made from pineapple leaves." },
    { id: 8, name: "Forged Metal Clock", price: 5400, img: "item-8.jpg", maker: "Vikram (Punjab)", cat: "metal", desc: "Industrial village aesthetic forged in a community smithy." },
    { id: 9, name: "Leaf Texture Mirror", price: 11200, img: "item-9.jpg", maker: "Priya (Kerala)", cat: "wallart", desc: "Real teak leaves pressed into wet clay frames." },
    { id: 10, name: "Brass Tribal Earrings", price: 3200, img: "item-10.jpg", maker: "Anju (Odisha)", cat: "jewelry", desc: "Intricate filigree work inspired by ancient motifs." }
];

// --- 1. GALLERY & MODAL LOGIC ---
const grid = document.getElementById('productGrid');

function displayProducts(filter = 'all') {
    if (!grid) return; 
    grid.innerHTML = "";
    const filtered = filter === 'all' ? products : products.filter(p => p.cat === filter);

    filtered.forEach(p => {
        grid.innerHTML += `
            <div class="product-card" onclick="openModal(${p.id})">
                <div class="img-slot" style="background: #151515; height: 320px; overflow: hidden; border-radius: 20px;">
                    <img src="../static/assets/products/${p.img}" style="width:100%; height:100%; object-fit:cover;">
                </div>
                <div class="info-slot" style="padding: 20px 0;">
                    <span style="font-size:10px; color:var(--gold); letter-spacing:2px;">HANDCRAFTED</span>
                    <h3 style="font-family:'Playfair Display'; font-size:1.3rem;">${p.name}</h3>
                    <p style="color:var(--gold); font-weight:700; font-size:1.2rem;">₹${p.price.toLocaleString('en-IN')}</p>
                </div>
            </div>
        `;
    });
}

function openModal(id) {
    const p = products.find(item => item.id === id);
    const modal = document.getElementById('productModal');
    if(!modal) return;
    
    document.getElementById('modalImg').src = `../static/assets/products/${p.img}`;
    document.getElementById('modalTitle').innerText = p.name;
    document.getElementById('modalMaker').innerText = `Handcrafted by ${p.maker}`;
    document.getElementById('modalDesc').innerText = p.desc;
    document.getElementById('modalPrice').innerText = `₹${p.price.toLocaleString('en-IN')}`;
    
    document.getElementById('modalAddBtn').onclick = (e) => {
        e.stopPropagation();
        addItem(p.name, p.price);
        closeModal();
    };
    modal.classList.add('active');
}

function closeModal() {
    const modal = document.getElementById('productModal');
    if(modal) modal.classList.remove('active');
}

// --- 2. CORE CART SYSTEM (INR SYNC) ---
let cartData = [];

function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    if (sidebar && overlay) {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('show');
    }
}

function addItem(name, price) {
    cartData.push({ name, price });

    // Update Icon
    const countLabel = document.getElementById('cart-count');
    if (countLabel) countLabel.innerText = cartData.length;

    // Update Sidebar List
    const list = document.getElementById('cartItemsList');
    if (list) {
        if (cartData.length === 1) list.innerHTML = ""; 

        const itemHTML = `
            <div class="cart-item-ui" style="display: flex; gap: 15px; margin-bottom: 20px; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 15px;">
                <div style="width: 55px; height: 55px; background: #222; border-radius: 10px;"></div>
                <div>
                    <p style="font-weight: 600; font-size: 14px; color: white;">${name}</p>
                    <p style="color: var(--gold); font-size: 13px;">₹${price.toLocaleString('en-IN')}</p>
                </div>
            </div>
        `;
        list.insertAdjacentHTML('beforeend', itemHTML);
    }

    // Update Total
    const totalElement = document.getElementById('cart-total-price');
    if (totalElement) {
        let total = cartData.reduce((sum, item) => sum + item.price, 0);
        totalElement.innerText = `₹${total.toLocaleString('en-IN')}`;
    }

    toggleCart();
    showToast(name);
}

// For Landing Page buttons
function addOne(name, price) {
    addItem(name, price);
}

function showToast(name) {
    const toast = document.createElement('div');
    toast.style.cssText = "position:fixed; bottom:30px; right:30px; padding:15px 30px; background:rgba(20,20,20,0.9); color:var(--gold); border:1px solid var(--gold); border-radius:12px; z-index:9999; backdrop-filter:blur(10px); font-size:14px;";
    toast.innerHTML = `✨ ${name} added to bag`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
}

// --- 3. INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    displayProducts();

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelector('.filter-btn.active')?.classList.remove('active');
            e.target.classList.add('active');
            displayProducts(e.target.dataset.filter);
        });
    });
});