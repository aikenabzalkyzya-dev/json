let products = [];
let filtered = [];

fetch("data.json")
    .then(res => res.json())
    .then(data => {
        products = data;
        filtered = data;
        render(products);
    });

const grid = document.getElementById("mainGrid");
const modal = document.getElementById("modalWindow");

function render(data) {
    grid.innerHTML = data.map(p => `
        <div class="card">
            <img src="${p.img}" class="card-img">
            <div class="card-content">
                <span class="card-brand">${p.brand}</span>
                <h3>${p.name}</h3>
                <p class="card-price">${p.price}</p>
                <button class="btn-more" onclick="openModal(${p.id})">Толығырақ</button>
            </div>
        </div>
    `).join("");
}

function openModal(id) {
    const p = products.find(x => x.id === id);
    mImg.src = p.img;
    mTitle.innerText = p.name;
    mDesc.innerText = p.desc;
    mMat.innerText = p.mat;
    mColor.innerText = p.color;
    mBrand.innerText = p.brand;
    mPrice.innerText = p.price;
    modal.style.display = "flex";
}

document.querySelector(".close-x").onclick = () => modal.style.display = "none";

document.getElementById("searchInput").oninput = e => {
    const val = e.target.value.toLowerCase();
    render(filtered.filter(p =>
        p.name.toLowerCase().includes(val) ||
        p.brand.toLowerCase().includes(val)
    ));
};

document.querySelectorAll(".cat-btn").forEach(btn => {
    btn.onclick = () => {
        document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const cat = btn.dataset.cat;
        filtered = cat === "All" ? products : products.filter(p => p.type === cat);
        render(filtered);
    };
});
