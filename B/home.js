const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  const maxScroll = 300;
  const scroll = window.scrollY;
  const opacity = Math.min(scroll / maxScroll, 1);
  navbar.style.background = `rgba(17, 63, 103, ${opacity})`;
  if (scroll > 50) navbar.classList.add("scrolled");
  else navbar.classList.remove("scrolled");
});

(function() {
  const blue = document.querySelector('.logo-img.blue-logo');
  const white = document.querySelector('.logo-img.white-logo');
  if (!blue || !white) return;
  const max = 300;
  function updateLogoOpacity() {
    const s = Math.max(0, window.scrollY || 0);
    const t = Math.min(1, s / max);
    blue.style.opacity = String(1 - t);
    white.style.opacity = String(t);
  }
  (function fitLogoBox(){
    const logoBox = document.querySelector('.logo');
    const blueImg = document.querySelector('.logo-img.blue-logo');
    if (!logoBox || !blueImg) return;
    function setLogoWidthFromBlue() {
      const boxH = logoBox.clientHeight || 72;
      const ratio = (blueImg.naturalWidth && blueImg.naturalHeight)
        ? (blueImg.naturalWidth / blueImg.naturalHeight)
        : 2.8;
      logoBox.style.width = Math.round(boxH * ratio) + 'px';
    }
    if (blueImg.complete) setLogoWidthFromBlue();
    else blueImg.addEventListener('load', setLogoWidthFromBlue);
    window.addEventListener('resize', setLogoWidthFromBlue);
  })();
  updateLogoOpacity();
  window.addEventListener('scroll', updateLogoOpacity, { passive: true });
})();

const introElements = document.querySelectorAll('.intro h2, .intro h3, .intro p, .intro-btn');
const introObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('show');
      introObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
introElements.forEach(el => introObserver.observe(el));

const splitTextEls = document.querySelectorAll('.split-text h2, .split-text p, .split-btn');
const splitImgEls  = document.querySelectorAll('.split-image img');
const splitObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      if (entry.target.tagName === 'IMG') entry.target.classList.add('show-right');
      else entry.target.classList.add('show-left');
      splitObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
splitTextEls.forEach(el => splitObserver.observe(el));
splitImgEls.forEach(el => splitObserver.observe(el));

const slides = document.querySelectorAll(".slide");
let current = 0;
let slideInterval = setInterval(nextSlide, 4000);

function showSlide(next) {
  slides[current].classList.add("exit");
  setTimeout(() => slides[current].classList.remove("exit"), 1000);
  slides[current].classList.remove("active");
  slides[next].classList.add("active");
  current = next;
}
function nextSlide() {
  let next = (current + 1) % slides.length;
  showSlide(next);
}

/* ===== BLOG MODAL: consolidated & guarded =====
   This block sets up the modal only if #blogModal exists and guards
   each addEventListener so an earlier null lookup won't break the file. */
(function(){
  const blogModal = document.getElementById("blogModal");
  if(!blogModal) return; // no modal on this page — nothing to wire

  const modalTitle = document.getElementById("modalTitle");
  const modalContent = document.getElementById("modalContent");
  const modalMainImage = document.getElementById("modalMainImage");
  const modalSmall1 = document.getElementById("modalSmall1");
  const modalSmall2 = document.getElementById("modalSmall2");

  let currentBlogIndex = 0;

  const blogs = [
    {
      title: "The Secrets of Perfect Pasta",
      mainImg: "blog-1.jpg",
      small1: "pasta1.jpg",
      small2: "pasta2.jpg",
      content: "Discover the authentic Italian way to make pasta — from selecting the right flour to the art of kneading dough. Learn why water temperature and drying time define the perfect texture."
    },
    {
      title: "Wine Pairing 101",
      mainImg: "blog-2.jpeg",
      small1: "wine1.jpg",
      small2: "wine2.jpg",
      content: "Unlock the secrets of pairing wines with dishes. Learn how to balance sweetness, acidity, and tannins for the ultimate dining harmony."
    },
    {
      title: "The Story of Tiramisu",
      mainImg: "blog-3.webp",
      small1: "tiramisu1.jpg",
      small2: "tiramisu2.jpg",
      content: "From its humble beginnings in Treviso, Tiramisu became a symbol of love and comfort. Explore the layers of espresso, mascarpone, and cocoa that make it timeless."
    },
    {
      title: "Mastering Wood-Fired Pizza",
      mainImg: "blog-4.jpg",
      small1: "pizza1.jpg",
      small2: "pizza2.jpg",
      content: "Learn how a blazing wood oven transforms simple dough and sauce into a masterpiece. Temperature, timing, and toppings — every detail counts."
    },
    {
      title: "The Art of Plating",
      mainImg: "blog-5.jpg",
      small1: "plating1.jpg",
      small2: "plating2.jpg",
      content: "Food presentation is an art. Discover balance, color contrast, and texture tricks that turn dishes into visual poetry."
    },
    {
      title: "Secrets of Italian Herbs",
      mainImg: "blog-6.jpg",
      small1: "herbs1.jpg",
      small2: "herbs2.jpg",
      content: "From basil to oregano, Italian herbs define Mediterranean cuisine. Learn how to grow, store, and blend them for authentic flavors."
    },
    {
      title: "Making the Perfect Espresso",
      mainImg: "blog-7.jpg",
      small1: "espresso1.jpg",
      small2: "espresso2.jpg",
      content: "Espresso is more than coffee — it's culture. Understand grind size, water pressure, and crema for café-quality shots at home."
    },
    {
      title: "History of Casa de Amore",
      mainImg: "blog-8.jpg",
      small1: "casa1.jpg",
      small2: "casa2.jpg",
      content: "From a small trattoria to a beloved Italian destination — explore how Casa de Amore’s journey blends passion, tradition, and taste."
    }
  ];

  function renderBlogToModal(index){
    const blog = blogs[index];
    if(!blog) return;
    currentBlogIndex = index;
    if(modalTitle) modalTitle.textContent = blog.title || "";
    if(modalContent) modalContent.textContent = blog.content || "";
    if(modalMainImage) modalMainImage.src = blog.mainImg || "";
    if(modalSmall1) modalSmall1.src = blog.small1 || "";
    if(modalSmall2) modalSmall2.src = blog.small2 || "";
  }

  function openBlogModal(index){
    renderBlogToModal(index);
    blogModal.style.display = "flex";
    document.body.style.overflow = "hidden";
    
  }

  function closeBlogModal(){
    blogModal.style.display = "none";
    document.body.style.overflow = "auto";
  }

  const closeBtn = blogModal.querySelector('.close-btn');
  if(closeBtn) closeBtn.addEventListener('click', closeBlogModal);

  const arrowRight = blogModal.querySelector('.arrow-btn.right');
  const arrowLeft = blogModal.querySelector('.arrow-btn.left');
  if(arrowRight) arrowRight.addEventListener('click', function(){ openBlogModal((currentBlogIndex + 1) % blogs.length); });
  if(arrowLeft) arrowLeft.addEventListener('click', function(){ openBlogModal((currentBlogIndex - 1 + blogs.length) % blogs.length); });

  blogModal.addEventListener('click', function(e){ if(e.target === blogModal) closeBlogModal(); });

  document.querySelectorAll('.read-more').forEach((btn, i) => {
    if(!btn) return;
    btn.addEventListener('click', function(e){
      e.preventDefault();
      const attr = this.getAttribute('data-index');
      const idx = (attr !== null && !isNaN(Number(attr))) ? Number(attr) : i;
      openBlogModal(idx);
    });
  });

  // keyboard navigation
  document.addEventListener('keydown', function(e){
    if(blogModal.style.display !== 'flex') return;
    if(e.key === 'Escape') closeBlogModal();
    if(e.key === 'ArrowRight') openBlogModal((currentBlogIndex + 1) % blogs.length);
    if(e.key === 'ArrowLeft') openBlogModal((currentBlogIndex - 1 + blogs.length) % blogs.length);
  });

  // expose small helpers for debugging if needed
  window.openBlogModal = openBlogModal;
  window.closeBlogModal = closeBlogModal;
})();

