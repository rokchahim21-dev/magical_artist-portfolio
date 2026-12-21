
// ============================
// ROUKAYA — WEBSITE INTERACTIONS
// ============================

// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navigation = document.getElementById("navigation");

menuBtn.addEventListener("click", () => {
    navigation.classList.toggle("open");
});

document.querySelectorAll("#navigation a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("open");
    });
});


// GALLERY FILTERS

const filters = document.querySelectorAll(".filter");
const artworks = document.querySelectorAll(".art-card");

filters.forEach(button => {

    button.addEventListener("click", () => {

        filters.forEach(filter => {
            filter.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.filter;

        artworks.forEach(artwork => {

            if (
                category === "all" ||
                artwork.dataset.category === category
            ) {
                artwork.style.display = "block";
            } else {
                artwork.style.display = "none";
            }

        });

    });

});


// ARTWORK LIGHTBOX

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

document.querySelectorAll(".art-card img").forEach(image => {

    image.addEventListener("click", () => {

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        lightbox.classList.add("show");

    });

});

closeLightbox.addEventListener("click", () => {
    lightbox.classList.remove("show");
});

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
        lightbox.classList.remove("show");
    }

});


// ESCAPE KEY TO CLOSE IMAGE

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        lightbox.classList.remove("show");
    }

});


// MAGICAL FLOATING PARTICLES

function createParticle() {

    const particle = document.createElement("div");

    particle.innerHTML = "✧";

    particle.style.position = "fixed";
    particle.style.left = Math.random() * 100 + "vw";
    particle.style.top = "100vh";
    particle.style.color = "#d6b878";
    particle.style.fontSize = (Math.random() * 12 + 8) + "px";
    particle.style.opacity = "0.7";
    particle.style.pointerEvents = "none";
    particle.style.zIndex = "5";
    particle.style.transition = "transform 7s linear, opacity 7s linear";

    document.body.appendChild(particle);

    requestAnimationFrame(() => {
        particle.style.transform =
            `translateY(-110vh) rotate(${Math.random() * 360}deg)`;
        particle.style.opacity = "0";
    });

    setTimeout(() => {
        particle.remove();
    }, 7200);

}

// Create a new magical particle every 900 milliseconds

setInterval(createParticle, 900);
