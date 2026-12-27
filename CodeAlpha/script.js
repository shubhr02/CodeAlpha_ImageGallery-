
const images = [
    {src:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",title:"Mountain Escape",category:"nature"},
    {src:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900",title:"Alpine Beauty",category:"nature"},
    {src:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900",title:"Into The Forest",category:"nature"},
    {src:"https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=900",title:"Modern Architecture",category:"architecture"},
    {src:"https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=900",title:"Urban Geometry",category:"architecture"},
    {src:"https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=900",title:"Minimal Living",category:"architecture"},
    {src:"https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900",title:"Into The Wild",category:"travel"},
    {src:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900",title:"The Great Peaks",category:"travel"},
    {src:"https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=900",title:"Blue Paradise",category:"travel"},
    {src:"https://images.unsplash.com/photo-1549366021-9f761d450615?w=900",title:"Wild Elephant",category:"wildlife"},
    {src:"https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=900",title:"Wildlife Portrait",category:"wildlife"},
    {src:"https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=900",title:"Fox In Nature",category:"wildlife"}
];

const gallery = document.getElementById("galleryGrid");
const searchInput = document.getElementById("searchInput");
const lightbox = document.getElementById("lightbox");

let currentImages = [...images];
let currentIndex = 0;

function displayImages(data) {
    gallery.innerHTML = "";

    data.forEach((img) => {
        const card = document.createElement("div");
        card.className = "gallery-card";

        card.innerHTML = `
            <img src="${img.src}" alt="${img.title}" loading="lazy">
            <div class="image-info">
                <h3>${img.title}</h3>
                <p>${img.category}</p>
            </div>
        `;

        card.addEventListener("click", () => {
            currentImages = data;
            currentIndex = data.indexOf(img);
            openLightbox();
        });

        gallery.appendChild(card);
    });

    document.getElementById("imageCount").textContent =
        `${data.length} Photos`;
}

function filterGallery() {
    const category = document.querySelector(".filters .active").dataset.category;
    const search = searchInput.value.toLowerCase();

    const filtered = images.filter(img => {
        const matchCategory =
            category === "all" || img.category === category;

        const matchSearch =
            img.title.toLowerCase().includes(search);

        return matchCategory && matchSearch;
    });

    displayImages(filtered);
}

document.querySelectorAll(".filters button").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelector(".filters .active").classList.remove("active");
        button.classList.add("active");
        filterGallery();
    });
});

searchInput.addEventListener("input", filterGallery);

function openLightbox() {
    const img = currentImages[currentIndex];

    document.getElementById("lightboxImage").src = img.src;
    document.getElementById("lightboxTitle").textContent = img.title;
    document.getElementById("lightboxCounter").textContent =
        `${currentIndex + 1} / ${currentImages.length}`;

    lightbox.classList.add("show");
}

function nextImage() {
    currentIndex = (currentIndex + 1) % currentImages.length;
    openLightbox();
}

function previousImage() {
    currentIndex =
        (currentIndex - 1 + currentImages.length) % currentImages.length;
    openLightbox();
}

document.getElementById("nextBtn").addEventListener("click", nextImage);
document.getElementById("prevBtn").addEventListener("click", previousImage);

document.getElementById("closeBtn").addEventListener("click", () => {
    lightbox.classList.remove("show");
});

lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove("show");
    }
});

document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("show")) return;

    if (e.key === "ArrowRight") nextImage();
    if (e.key === "ArrowLeft") previousImage();
    if (e.key === "Escape") lightbox.classList.remove("show");
});

displayImages(images);
