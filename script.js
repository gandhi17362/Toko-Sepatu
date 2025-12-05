const WA_NUMBER = "6289785257521";

let cart = [];
let total = 0;

const cartList = document.querySelector(".cart-list");
const totalHarga = document.querySelector(".total-harga");
const emptyText = document.querySelector(".empty");
const cartSidebar = document.getElementById("cart");
const cartIcon = document.getElementById("cart-icon");

// Toggle Keranjang
cartIcon.addEventListener("click", () => {
    cartSidebar.classList.toggle("active");
});

// Tambah ke Keranjang
document.querySelectorAll(".add-cart").forEach((btn) => {
    btn.addEventListener("click", () => {
        const card = btn.parentElement;
        const name = card.querySelector("h3").innerText;
        const price = parseInt(card.querySelector(".price").innerText);
        const img = card.querySelector("img").src;

        let item = cart.find(x => x.name === name);
        if(item) item.qty++;
        else cart.push({ name, price, img, qty: 1 });

        renderCart();
    });
});

// Render Keranjang
function renderCart(){
    cartList.innerHTML = "";
    total = 0;
    cart.forEach((item,i)=>{
        total += item.price*item.qty;
        cartList.innerHTML += `
        <div class="cart-item">
            <img src="${item.img}">
            <div class="info">
                <b>${item.name}</b><br>
                Rp ${(item.price*item.qty).toLocaleString("id-ID")}
            </div>
            <div class="qty-box">
                <button onclick="kurang(${i})">-</button>
                <span>${item.qty}</span>
                <button onclick="tambah(${i})">+</button>
            </div>
            <button onclick="hapus(${i})">×</button>
        </div>
        `;
    });
    totalHarga.innerText = "Rp " + total.toLocaleString("id-ID");
    emptyText.style.display = cart.length===0?"block":"none";
}

// Fungsi qty dan hapus
function tambah(i){ cart[i].qty++; renderCart(); }
function kurang(i){ cart[i].qty--; if(cart[i].qty<=0) cart.splice(i,1); renderCart(); }
function hapus(i){ cart.splice(i,1); renderCart(); }

// Checkout WA
document.querySelector(".order").addEventListener("submit",(e)=>{
    e.preventDefault();
    if(cart.length===0) return alert("Keranjang masih kosong!");
    const nama = document.getElementById("nama").value;
    const telp = document.getElementById("telp").value;
    const alamat = document.getElementById("alamat").value;
    let pesan = `Halo, saya ingin memesan:%0A%0A`;
    cart.forEach(item=>{
        pesan+=`- ${item.name} (${item.qty}x) = Rp ${(item.price*item.qty).toLocaleString("id-ID")}%0A`;
    });
    pesan += `%0A*Total: Rp ${total.toLocaleString("id-ID")}*%0A%0A`;
    pesan += `*Data Pemesan:*%0ANama: ${nama}%0ATelepon: ${telp}%0AAlamat: ${alamat}`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${pesan}`,"_blank");
});
