// // ===================== NAVBAR SCROLL & LOGO =====================
// const navbar = document.getElementById("navbar");
// window.addEventListener("scroll", () => {
//   const maxScroll = 300;
//   const scroll = window.scrollY;
//   const opacity = Math.min(scroll / maxScroll, 1);
//   navbar.style.background = `rgba(17, 63, 103, ${opacity})`;
//   if (scroll > 50) navbar.classList.add("scrolled");
//   else navbar.classList.remove("scrolled");
// });

// (function() {
//   const blue = document.querySelector('.logo-img.blue-logo');
//   const white = document.querySelector('.logo-img.white-logo');
//   if (!blue || !white) return;
//   const max = 300;
//   function updateLogoOpacity() {
//     const s = Math.max(0, window.scrollY || 0);
//     const t = Math.min(1, s / max);
//     blue.style.opacity = String(1 - t);
//     white.style.opacity = String(t);
//   }
//   (function fitLogoBox(){
//     const logoBox = document.querySelector('.logo');
//     const blueImg = document.querySelector('.logo-img.blue-logo');
//     if (!logoBox || !blueImg) return;
//     function setLogoWidthFromBlue() {
//       const boxH = logoBox.clientHeight || 72;
//       const ratio = (blueImg.naturalWidth && blueImg.naturalHeight)
//         ? (blueImg.naturalWidth / blueImg.naturalHeight)
//         : 2.8;
//       logoBox.style.width = Math.round(boxH * ratio) + 'px';
//     }
//     if (blueImg.complete) setLogoWidthFromBlue();
//     else blueImg.addEventListener('load', setLogoWidthFromBlue);
//     window.addEventListener('resize', setLogoWidthFromBlue);
//   })();
//   updateLogoOpacity();
//   window.addEventListener('scroll', updateLogoOpacity, { passive: true });
// })();

// // ===================== INTRO & SPLIT SECTION ANIMATIONS =====================
// const introElements = document.querySelectorAll('.intro h2, .intro h3, .intro p, .intro-btn');
// const introObserver = new IntersectionObserver(entries => {
//   entries.forEach(entry => {
//     if(entry.isIntersecting){
//       entry.target.classList.add('show');
//       introObserver.unobserve(entry.target);
//     }
//   });
// }, { threshold: 0.2 });
// introElements.forEach(el => introObserver.observe(el));

// const splitTextEls = document.querySelectorAll('.split-text h2, .split-text p, .split-btn');
// const splitImgEls  = document.querySelectorAll('.split-image img');
// const splitObserver = new IntersectionObserver(entries => {
//   entries.forEach(entry => {
//     if(entry.isIntersecting){
//       if (entry.target.tagName === 'IMG') entry.target.classList.add('show-right');
//       else entry.target.classList.add('show-left');
//       splitObserver.unobserve(entry.target);
//     }
//   });
// }, { threshold: 0.2 });
// splitTextEls.forEach(el => splitObserver.observe(el));
// splitImgEls.forEach(el => splitObserver.observe(el));

// // ===================== SLIDER =====================
// const slides = document.querySelectorAll(".slide");
// let current = 0;
// let slideInterval = setInterval(nextSlide, 4000);

// function showSlide(next) {
//   slides[current].classList.add("exit");
//   setTimeout(() => slides[current].classList.remove("exit"), 1000);
//   slides[current].classList.remove("active");
//   slides[next].classList.add("active");
//   current = next;
// }

// function nextSlide() {
//   let next = (current + 1) % slides.length;
//   showSlide(next);
// }

// // ===================== MODAL HANDLING =====================
// function openModal(modalId) {
//   const modal = document.getElementById(modalId);
//   if(modal) modal.style.display = "block";
// }

// function closeModal(modalId) {
//   const modal = document.getElementById(modalId);
//   if(modal) modal.style.display = "none";
// }

// ===================== MODAL HANDLING =====================
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if(modal) modal.style.display = "block";
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if(modal) modal.style.display = "none";
}

const loginBtn = document.querySelector(".login-btn");
const signupBtn = document.querySelector(".signup-btn");

if (loginBtn) {
  loginBtn.addEventListener("click", e => {
    e.preventDefault();
    openModal("loginModal");
  });
}

if (signupBtn) {
  signupBtn.addEventListener("click", e => {
    e.preventDefault();
    openModal("signupModal");
  });
}

document.querySelectorAll(".close").forEach(btn => {
  btn.addEventListener("click", function(){
    closeModal(this.getAttribute("data-close"));
  });
});

window.addEventListener("click", e => {
  if(e.target.classList.contains("modal")){
    e.target.style.display = "none";
  }
});

// ===================== LOGIN & SIGNUP =====================
function showProfileOnNavbar() {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const profileIcon = document.getElementById("profile-icon");
  const profileName = document.getElementById("profile-name");
  const loginBtnEl = document.querySelector(".login-btn")?.parentElement;
  const signupBtnEl = document.querySelector(".signup-btn")?.parentElement;

  if (!profileIcon || !profileName) return;

  if (isLoggedIn) {
    const userData = JSON.parse(localStorage.getItem("userData")) || {};
    let firstName = userData.fullName?.split(" ")[0] || userData.email?.split("@")[0] || "User";
    firstName = firstName.charAt(0).toUpperCase() + firstName.slice(1);

    profileIcon.style.display = "inline-flex";
    profileName.textContent = "CIAO! " + firstName;
    if (loginBtnEl) loginBtnEl.style.display = "none";
    if (signupBtnEl) signupBtnEl.style.display = "none";
  } else {
    profileIcon.style.display = "none";
    profileName.textContent = "";
    if (loginBtnEl) loginBtnEl.style.display = "inline-block";
    if (signupBtnEl) signupBtnEl.style.display = "inline-block";
  }
}

const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", e => {
    e.preventDefault();

    // Read inputs from the login FORM specifically (positional) to avoid
    // accidentally selecting the wrong password input elsewhere on the page.
  const formInputs = e.target.querySelectorAll("input");
  const emailRaw = formInputs[0]?.value?.trim() || "";
  const email = emailRaw.toLowerCase();
  const password = formInputs[1]?.value?.trim() || "";

    // Get stored user data
      // Load users index (per-email) and fetch the stored user for this email
      const users = JSON.parse(localStorage.getItem("users")) || {};
      const storedUserData = users[email] || null;

      // If no user at all
      if (!storedUserData) {
        alert("No account found. Please signup first.");
        return;
      }

      // If email matches but password is wrong
      if (storedUserData.password !== password) {
        // Small console trace to help debugging if needed
        console.log("LOGIN PASSWORD MISMATCH", { stored: storedUserData.password, entered: password });
        alert("Incorrect password. Please try again.");
        return;
      }

    // Login successful - set logged in flag
    // Mark as logged in and remember which user is active
    localStorage.setItem("isLoggedIn", "true");
    // Backwards-compat: store the currently active user's data in `userData`
    localStorage.setItem("userData", JSON.stringify(storedUserData));
    // Remember current user email for per-user storage keys
    localStorage.setItem("currentUserEmail", email);
    closeModal("loginModal");
    showProfileOnNavbar();
  });
}

const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", e => {
    e.preventDefault();
    
    // Get all inputs from the signup form in order
  const inputs = e.target.querySelectorAll("input");
  const fullName = inputs[0]?.value.trim() || "";
  const emailRaw = inputs[1]?.value.trim() || "";
  const email = emailRaw.toLowerCase();
  const contact = inputs[2]?.value.trim() || "";
  const address = inputs[3]?.value.trim() || "";
  const password = inputs[4]?.value.trim() || "";
    
    // Validate all fields are filled
    if (!fullName || !email || !password) {
      alert("Please fill in all fields.");
      return;
    }
    
    // Check if email already registered
    const existingUser = JSON.parse(localStorage.getItem("userData")) || null;
    
    if (existingUser && (existingUser.email || "").toLowerCase() === email) {
      alert("This email is already registered. Please login instead.");
      return;
    }
    
  // Save user into per-email users map so preferences are per-account
  const users = JSON.parse(localStorage.getItem("users")) || {};
  const newUserData = { fullName, email, contact, address, password };
  // If there are existing properties for this email (preferences), merge them
  const existingForEmail = users[email] || {};
  const merged = Object.assign({}, existingForEmail, newUserData);
  users[email] = merged;
  localStorage.setItem("users", JSON.stringify(users));

  // For backward compatibility other code expects `userData` to be the current user
  localStorage.setItem("userData", JSON.stringify(merged));
  localStorage.setItem("isLoggedIn", "true");
  // Remember current user email
  localStorage.setItem("currentUserEmail", email);
    
    closeModal("signupModal");
    showProfileOnNavbar();
    
    // Clear form fields
    e.target.reset();
  });
}

window.addEventListener("load", showProfileOnNavbar);


// ===================== PROFILE MODAL =====================
const profileIcon = document.getElementById("profile-icon");
if (profileIcon) {
  profileIcon.addEventListener("click", function () {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (!isLoggedIn) {
      alert("Please login first.");
      return;
    }
    const userData = JSON.parse(localStorage.getItem("userData")) || {};

    const pName = document.getElementById("pName");
    const pEmail = document.getElementById("pEmail");
    const pContact = document.getElementById("pContact");
    const pAddress = document.getElementById("pAddress");
    
    if (pName) pName.textContent = userData.fullName || userData.email?.split("@")[0] || "User";
    if (pEmail) pEmail.textContent = userData.email || "—";
    if (pContact) pContact.textContent = userData.contact || "—";
    if (pAddress) pAddress.textContent = userData.address || "—";

    openModal("profileModal");
  });
}

// ===================== LOGOUT =====================
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", function () {
    localStorage.setItem("isLoggedIn", "false");
    // Clear the remembered current user so next login starts fresh
    localStorage.removeItem("currentUserEmail");
    closeModal("profileModal");
    showProfileOnNavbar();
  });
}

// // new
// /* ==== BLOG MODAL FUNCTIONALITY ==== */
// const blogModal = document.getElementById("blogModal");
// const modalTitle = document.getElementById("modalTitle");
// const modalContent = document.getElementById("modalContent");
// const modalMainImage = document.getElementById("modalMainImage");
// const modalSmall1 = document.getElementById("modalSmall1");
// const modalSmall2 = document.getElementById("modalSmall2");

// let currentBlogIndex = 0;

// const blogs = [
//   {
//     title: "The Secrets of Perfect Pasta",
//     mainImg: "blog-1.jpg",
//     small1: "small1a.jpg",
//     small2: "small1b.jpg",
//     content:
//       "Discover authentic Italian pasta-making secrets — from dough kneading to perfect al dente texture. Explore the use of regional flours, hand-cut ribbons, and the importance of water temperature for traditional flavor."
//   },
//   {
//     title: "Wine Pairing 101",
//     mainImg: "blog-2.jpeg",
//     small1: "small2a.jpg",
//     small2: "small2b.jpg",
//     content:
//       "Learn how to pair wine like a sommelier. Understand body, tannins, and acidity balance for each dish — from rich reds for steaks to crisp whites for seafood."
//   },
//   {
//     title: "The Story of Tiramisu",
//     mainImg: "blog-3.webp",
//     small1: "small3a.jpg",
//     small2: "small3b.jpg",
//     content:
//       "Dive into the origins of Tiramisu from Treviso, Italy — a dessert layered with espresso-soaked savoiardi, mascarpone, and cocoa dust. Discover how its name literally means 'pick me up.'"
//   },
//   {
//     title: "Olive Oil: The Liquid Gold of Italy",
//     mainImg: "blog-4.jpeg",
//     small1: "small4a.jpg",
//     small2: "small4b.jpg",
//     content:
//       "Explore how olive oil defines Mediterranean cuisine. From early morning harvests to cold pressing, every bottle captures centuries of tradition and health benefits."
//   },
//   {
//     title: "Regional Flavors of Tuscany",
//     mainImg: "blog-5.jpg",
//     small1: "small5a.jpg",
//     small2: "small5b.jpg",
//     content:
//       "Tuscany’s culinary magic lies in simplicity — rustic bread, earthy olive oils, and slow-cooked soups like ribollita. Each bite tells a story of heritage and soil."
//   },
//   {
//     title: "Perfecting Risotto",
//     mainImg: "blog-6.jpg",
//     small1: "small6a.jpg",
//     small2: "small6b.jpg",
//     content:
//       "Risotto is all about patience and timing. Learn how to stir, simmer, and serve this creamy Italian comfort dish the authentic way."
//   },
//   {
//     title: "Mastering Italian Sauces",
//     mainImg: "blog-7.jpg",
//     small1: "small7a.jpg",
//     small2: "small7b.jpg",
//     content:
//       "From pesto to marinara, sauces define Italian cuisine. Each recipe blends regional herbs and local ingredients into timeless flavor bases."
//   },
//   {
//     title: "Exploring Italian Street Food",
//     mainImg: "blog-8.jpg",
//     small1: "small8a.jpg",
//     small2: "small8b.jpg",
//     content:
//       "Journey through Italy’s vibrant streets — tasting arancini, panzerotti, and other handheld delights born from generations of culinary innovation."
//   }
// ];

// // open modal
// function openBlogModal(index) {
//   const blog = blogs[index];
//   modalTitle.textContent = blog.title;
//   modalContent.textContent = blog.content;
//   modalMainImage.src = blog.mainImg;
//   modalSmall1.src = blog.small1;
//   modalSmall2.src = blog.small2;
//   blogModal.style.display = "flex";
//   currentBlogIndex = index;
//   document.body.style.overflow = "hidden"; // prevent background scroll
// }

// // close modal
// function closeBlogModal() {
//   blogModal.style.display = "none";
//   document.body.style.overflow = "auto";
// }

// // next/prev blogs
// function nextBlog() {
//   currentBlogIndex = (currentBlogIndex + 1) % blogs.length;
//   openBlogModal(currentBlogIndex);
// }
// function prevBlog() {
//   currentBlogIndex = (currentBlogIndex - 1 + blogs.length) % blogs.length;
//   openBlogModal(currentBlogIndex);
// }

// // click “Read More”
// document.addEventListener("DOMContentLoaded", () => {
//   document.querySelectorAll(".read-more").forEach(btn => {
//     btn.addEventListener("click", (e) => {
//       const index = parseInt(btn.getAttribute("data-index"));
//       openBlogModal(index);
//     });
//   });
// });



// // close modal on outside click
// window.addEventListener("click", (e) => {
//   if (e.target === blogModal) closeBlogModal();
// });

// window.openBlogModal = openBlogModal;
// window.closeBlogModal = closeBlogModal;
// window.nextBlog = nextBlog;
// window.prevBlog = prevBlog;


// ===================== NAVBAR SCROLL & LOGO =====================
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (!navbar) return; // guard when header isn't present on the page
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

// ===================== INTRO & SPLIT SECTION ANIMATIONS =====================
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

// ===================== SLIDER =====================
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

// ===================== MODAL HANDLING =====================
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if(modal) modal.style.display = "block";
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if(modal) modal.style.display = "none";
}

const _loginBtn = document.querySelector(".login-btn");
if (_loginBtn) {
  _loginBtn.addEventListener("click", e => {
    e.preventDefault();
    openModal("loginModal");
  });
}

const _signupBtn = document.querySelector(".signup-btn");
if (_signupBtn) {
  _signupBtn.addEventListener("click", e => {
    e.preventDefault();
    openModal("signupModal");
  });
}

const _closeButtons = document.querySelectorAll(".close");
if (_closeButtons && _closeButtons.length) {
  _closeButtons.forEach(btn => {
    btn.addEventListener("click", function(){
      const target = this.getAttribute("data-close");
      if (target) closeModal(target);
    });
  });
}

window.addEventListener("click", e => {
  if(e.target.classList.contains("modal")){
    e.target.style.display = "none";
  }
});

// ===================== LOGIN & SIGNUP (consolidated) =====================
// The authoritative showProfileOnNavbar() is defined earlier and uses
// the `isLoggedIn` flag in localStorage. Ensure it's called on load and
// avoid duplicate/contradictory implementations.
window.addEventListener("load", showProfileOnNavbar);

// ===================== PROFILE MODAL =====================
const _profileIcon = document.getElementById("profile-icon");
if (_profileIcon) {
  _profileIcon.addEventListener("click", function () {
  const storedData = localStorage.getItem("userData");
  if (!storedData) return;
  const user = JSON.parse(storedData);

  document.getElementById("pName").textContent = user.fullName || user.email?.split("@")[0] || "User";
  document.getElementById("pEmail").textContent = user.email || "—";
  document.getElementById("pContact").textContent = user.contact || "—";
  document.getElementById("pAddress").textContent = user.address || "—";

  openModal("profileModal");
  });
}

// (logout handler above manages sign-out; no duplicate here)

// ===================== BLOG MODAL =====================
const blogModal = document.getElementById("blogModal");
const modalTitle = document.getElementById("modalTitle");
const modalContent = document.getElementById("modalContent");
const modalMainImage = document.getElementById("modalMainImage");
const modalSmall1 = document.getElementById("modalSmall1");
const modalSmall2 = document.getElementById("modalSmall2");

let currentBlogIndex = 0;

const blogs = [
  {
    title: "The Secrets of Perfect Pasta",
    mainImg: "pasta-3.jpg",
    small1: "1.png",
    small2: "blog-1.jpg",
  content: `
1. The Flour 🌾
    The right flour dictates the final texture:
   Use '00' flour for a delicate, silky result then use Semolina for a hearty, chewy texture.
2. Patience: Knead & Rest⏳
    Knead for a full 15 minutes.
   Rest the dough for at least 30 minutes to make it pliable for thin rolling.
3. The Finish: The Glaze ✨
   Salt the water until it tastes "like the sea."
   Finish by tossing the pasta in the sauce with a splash of starchy pasta water to create a perfect, creamy glaze. Buon Appetito!`
  },
  {
    title: "Wine Pairing 101",
    mainImg: "wine.jpg",
    small1: "2.png",
    small2: "blog-2.jpeg",
    content: `A.  Match Weight ⚖️
Balance the wine's body with the dish's intensity.
Light wines (Pinot Grigio) go with light food (seafood).
Heavy wines (Barolo) go with rich food (braised meats).
B. Regional Harmony 🌍
Follow the "grows together, goes together" rule.
The wine and food of a region are always naturally suited.
C. Complement or Contrast 💥
Use flavor profiles for balance:
Contrast: Use a high-acidity wine (Sauvignon Blanc) to cut the richness of creamy dishes.
Complement: Pair an earthy wine (Nebbiolo) with earthy flavors like mushrooms or truffles.
Salute!`
  },
  {
    title: "The Story of Tiramisu",
    mainImg: "tiramisu.jpg",
    small1: "3.png",
    small2: "blog-3.webp",
    content: `A Debate on Origin 🇮🇹
Most claims point to the mid-20th century in Treviso, Veneto, where it was named Tirami Sù ("pick-me-up").

The Simple Foundation 🧱
The authentic recipe uses only six key ingredients: Ladyfingers, espresso, Mascarpone, egg yolks, sugar, and cocoa powder.

How It’s Made Today 🥄
Ladyfingers are briefly dipped in espresso and layered with the creamy Mascarpone mixture.`
  },
  {
    title: "Neapolitan Pizza Traditions",
    mainImg: "chefs.jpg",
    small1: "4.png",
    small2: "blog-4.jpg",
    content: `
The Protected Dough 🇮🇹
The crust's uniqueness comes from a simple dough: 00 flour, water, yeast, and salt.

Approved Ingredients 🍅
High-quality is non-negotiable: Only San Marzano tomatoes, fresh buffalo mozzarella, olive oil, and fresh basil are permitted.

The Flash Cook 🔥
The pizza is cooked in a wood-fired oven at 485°C (905°F) for only 60–90 seconds.
This extreme heat creates the characteristic airy, soft center and puffy, charred crust (cornicione).`
  },
  {
    title: "The Evolution of Italian Fine Dining",
    mainImg: "ambience.jpg",
    small1: "5.png",
    small2: "blog-5.jpg",
    content: `🌟talian Way of Dining:-

Roots in Regional Simplicity 🇮🇹
Italian cooking began as diverse, hyper-regional cucina povera  based on local, fresh ingredients.
Dishes were rustic, and simplicity was prized over technique.

The Michelin Era ✨
Modern chefs, pioneered by figures like Gualtiero Marchesi, introduced modern Italian fine dining.
They blend the core reverence for quality ingredients, leading to today’s Michelin-starred excellence.`
  },
  {
    title: "Why Olive Oil is Liquid Gold",
    mainImg: "olive.jpg",
    small1: "6.png",
    small2: "blog-6.jpg",
    content: `1. Health Benefits: The Mediterranean Secret 🩺
Heart Health: EVOO is rich in monounsaturated fats that lower "bad" cholesterol.

2. Culinary Gold: Extra Virgin Only 
Quality: EVOO is the highest grade, extracted only by cold-pressing to preserve nutrients and flavor.
Usage: Use EVOO for finishing dishes (salads, bread) to maximize flavor; use cheaper oils for high-heat cooking.

3. Flavor Profile: Quality Markers 👃
High-quality EVOO is defined by its low acidity and a balanced taste profile.`
  },
  {
    title: "The Italian Coffee Culture",
    mainImg: "coffee.jpg",
    small1: "7.png",
    small2: "blog-7.jpg",
    content: `
1. The Ritual: Quick & Social 🇮🇹
Standing Bar: Coffee is a fast, social break, consumed standing at the bar (counter).
Espresso is King: The default order is a caffè—a single, quickly-drunk shot of espresso.
2. Milk Rules: Noon Cutoff 🥛
Breakfast Only: Milk drinks (cappuccino, latte) are strictly for breakfast only, never ordered after 11 AM or after a meal.
After Lunch: Only a straight espresso is acceptable.
3. Unique Menu: Terminology 📋
Macchiato: Espresso "stained" with a dash of foam.
Latte: Simply means milk. You must order a caffè latte (espresso with milk).`
  },
  {
    title: "Farm-to-Table Italian Cuisine",
    mainImg: "farms.webp",
    small1: "8.png",
    small2: "blog-8.jpg",
    content: `Local Focus: Chefs adhere to kilometro zero ("zero kilometer")—sourcing ingredients from nearby local producers.
Benefit: This ensures maximum freshness and supports local economies with a low carbon footprint.

Menu Changes: Menus are constantly changing to reflect only what is truly seasonal and currently at its peak.
Flavor First: This honors the tradition of using simple ingredients at their highest quality.

Ethical Sourcing: Modern restaurants build transparent relationships with suppliers who use ethical and organic practices.
Waste Reduction: The historical cucina povera tradition encourages using every part of the ingredient, minimizing waste.`
  }
];

function openBlogModal(index){
  const blog = blogs[index];
  if(!blog) return;
  currentBlogIndex = index;
  modalTitle.textContent = blog.title || "";
  modalContent.innerHTML = (blog.content || "")
  .replace(/\n/g, "<br>")
  .replace(/ {2,}/g, "&nbsp;&nbsp;");

  if(modalMainImage) modalMainImage.src = blog.mainImg || "";
  if(modalSmall1) modalSmall1.src = blog.small1 || "";
  if(modalSmall2) modalSmall2.src = blog.small2 || "";
  if(blogModal) blogModal.style.display = "flex";
  document.body.style.overflow = "hidden";
  
}

function closeBlogModal(){
  if(blogModal) blogModal.style.display = "none";
  document.body.style.overflow = "auto";
}

function nextBlog(){
  currentBlogIndex = (currentBlogIndex + 1) % blogs.length;
  openBlogModal(currentBlogIndex);
}

function prevBlog(){
  currentBlogIndex = (currentBlogIndex - 1 + blogs.length) % blogs.length;
  openBlogModal(currentBlogIndex);
}

// Close modal when clicking outside content
window.addEventListener("click", (e) => {
  if(e.target === blogModal) closeBlogModal();
});

// Attach click to all Read More buttons (use data-index if present)
document.querySelectorAll(".read-more").forEach((btn, i) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const idxAttr = btn.getAttribute('data-index');
    const idx = idxAttr !== null ? parseInt(idxAttr, 10) : i;
    openBlogModal(idx);
  });
});

// Wire modal controls (close and arrows)
const closeBtn = document.querySelector('.close-btn');
const arrowRight = document.querySelector('.arrow-btn.right');
const arrowLeft = document.querySelector('.arrow-btn.left');
if (closeBtn) closeBtn.addEventListener('click', closeBlogModal);
if (arrowRight) arrowRight.addEventListener('click', nextBlog);
if (arrowLeft) arrowLeft.addEventListener('click', prevBlog);

// Keyboard support: Esc to close, left/right to navigate
window.addEventListener('keydown', (e) => {
  if (!blogModal || blogModal.style.display !== 'flex') return;
  if (e.key === 'Escape') closeBlogModal();
  if (e.key === 'ArrowRight') nextBlog();
  if (e.key === 'ArrowLeft') prevBlog();
});
