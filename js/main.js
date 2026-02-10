const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
const navLinks = navMenu.querySelectorAll("a");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});

const popup = document.getElementById("leadPopup");

  document.querySelectorAll(".open-lead-popup").forEach(btn => {
    btn.addEventListener("click", () => {
      popup.classList.add("active");
    });
  });

  function closeLeadPopup() {
    popup.classList.remove("active");
  }

  // Close when clicking outside
  popup.addEventListener("click", (e) => {
    if (e.target === popup) {
      closeLeadPopup();
    }
  });

  function openLeadPopup(event) {
    event.preventDefault(); // stop anchor default behavior
    document.getElementById("leadPopup").classList.add("active");
  }

  function closeLeadPopup() {
    document.getElementById("leadPopup").classList.remove("active");
  }


if (window.innerWidth <= 576) {
    const slider = document.querySelector(".fp-gold-grid");
    const cards = document.querySelectorAll(".fp-gold-card");
    const dots = document.querySelectorAll(".fp-dots .dot");

    let index = 0;

    function updateDots(i) {
      dots.forEach(dot => dot.classList.remove("active"));
      dots[i].classList.add("active");
    }

    function autoSlide() {
      index = (index + 1) % cards.length;
      slider.scrollTo({
        left: cards[index].offsetLeft,
        behavior: "smooth"
      });
      updateDots(index);
    }

    setInterval(autoSlide, 1500);

    slider.addEventListener("scroll", () => {
      let closestIndex = 0;
      let minDiff = Infinity;

      cards.forEach((card, i) => {
        const diff = Math.abs(card.offsetLeft - slider.scrollLeft);
        if (diff < minDiff) {
          minDiff = diff;
          closestIndex = i;
        }
      });

      updateDots(closestIndex);
      index = closestIndex;
    });
  }



   if (window.innerWidth <= 576) {

    const slider = document.querySelector(".compact-grid");
    const cards  = document.querySelectorAll(".c-item");
    const dots   = document.querySelectorAll(".highlights-dots .dot");

    let index = 0;

    function updateDots(i) {
      dots.forEach(dot => dot.classList.remove("active"));
      dots[i].classList.add("active");
    }

    function autoSlide() {
      index = (index + 1) % cards.length;
      slider.scrollTo({
        left: cards[index].offsetLeft,
        behavior: "smooth"
      });
      updateDots(index);
    }

    setInterval(autoSlide, 1500);

    slider.addEventListener("scroll", () => {
      let closestIndex = 0;
      let minDiff = Infinity;

      cards.forEach((card, i) => {
        const diff = Math.abs(card.offsetLeft - slider.scrollLeft);
        if (diff < minDiff) {
          minDiff = diff;
          closestIndex = i;
        }
      });

      updateDots(closestIndex);
      index = closestIndex;
    });
  }



 function setupAmenitiesSlider() {
    if (window.innerWidth > 576) return;

    const grid = document.querySelector(".amenities-grid");
    if (!grid || grid.dataset.sliderInit) return;

    grid.dataset.sliderInit = "true";

    const items = Array.from(grid.children);
    grid.innerHTML = "";

    for (let i = 0; i < items.length; i += 4) {
      const slide = document.createElement("div");
      slide.className = "amenities-slide";

      items.slice(i, i + 4).forEach(item => {
        slide.appendChild(item);
      });

      grid.appendChild(slide);
    }
  }

  setupAmenitiesSlider();
  window.addEventListener("resize", () => location.reload());


  if (window.innerWidth <= 576) {
    const slider = document.querySelector(".amenities-grid");
    let index = 0;

    setInterval(() => {
      index = (index + 1) % slider.children.length;
      slider.scrollTo({
        left: slider.children[index].offsetLeft,
        behavior: "smooth"
      });
    }, 2500);
  }