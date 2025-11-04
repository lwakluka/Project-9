/* ---------- Storage keys ---------- */
const STORAGE_KEY = "studio_products_v1";
const STORAGE_FAV = "studio_favs_v1";
const STORAGE_CART = "studio_cart_v1";
const STORAGE_LIKES = "studio_likes_v1";
const STORAGE_TRASH = "studio_trash_v1";

/* ---------- 30 Pexels images (brand-free names) ---------- */
const imagePool = [
  {
    name: "Aero Runner",
    price: 120,
    category: "Running",
    image:
      "https://images.pexels.com/photos/1456706/pexels-photo-1456706.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Midnight Glide",
    price: 110,
    category: "Casual",
    image:
      "https://images.pexels.com/photos/1302321/pexels-photo-1302321.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Urban Sprint",
    price: 95,
    category: "Running",
    image:
      "https://images.pexels.com/photos/1161528/pexels-photo-1161528.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Canvas Classic",
    price: 70,
    category: "Casual",
    image:
      "https://images.pexels.com/photos/19090/pexels-photo.jpg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Street Pulse",
    price: 140,
    category: "Lifestyle",
    image:
      "https://images.pexels.com/photos/1895019/pexels-photo-1895019.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Trail Voyager",
    price: 130,
    category: "Training",
    image:
      "https://images.pexels.com/photos/1537671/pexels-photo-1537671.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Boardwalk Loafer",
    price: 150,
    category: "Lifestyle",
    image:
      "https://images.pexels.com/photos/2857040/pexels-photo-2857040.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Night Runner",
    price: 160,
    category: "Running",
    image:
      "https://images.pexels.com/photos/786003/pexels-photo-786003.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Heritage Boot",
    price: 175,
    category: "Lifestyle",
    image:
      "https://images.pexels.com/photos/60619/boot-leather-shoe-old-60619.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Skate Fold",
    price: 88,
    category: "Casual",
    image:
      "https://images.pexels.com/photos/812875/pexels-photo-812875.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Velocity Knit",
    price: 155,
    category: "Running",
    image:
      "https://images.pexels.com/photos/981619/pexels-photo-981619.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Parkside Step",
    price: 72,
    category: "Casual",
    image:
      "https://images.pexels.com/photos/601177/pexels-photo-601177.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Float Sole",
    price: 125,
    category: "Running",
    image:
      "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Cedar Moc",
    price: 140,
    category: "Lifestyle",
    image:
      "https://images.pexels.com/photos/1143503/pexels-photo-1143503.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Nimbus Trainer",
    price: 132,
    category: "Running",
    image:
      "https://images.pexels.com/photos/2969318/pexels-photo-2969318.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Meridian Kick",
    price: 118,
    category: "Basketball",
    image:
      "https://images.pexels.com/photos/1070360/pexels-photo-1070360.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Pure Lace",
    price: 98,
    category: "Casual",
    image:
      "https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Leather Crest",
    price: 185,
    category: "Lifestyle",
    image:
      "https://images.pexels.com/photos/1566421/pexels-photo-1566421.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Campus Slip-on",
    price: 85,
    category: "Casual",
    image:
      "https://images.pexels.com/photos/1122605/pexels-photo-1122605.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Orbit Runner",
    price: 128,
    category: "Running",
    image:
      "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Shelter Loafer",
    price: 110,
    category: "Lifestyle",
    image:
      "https://images.pexels.com/photos/2965276/pexels-photo-2965276.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Stride Pro",
    price: 135,
    category: "Training",
    image:
      "https://images.pexels.com/photos/2529147/pexels-photo-2529147.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Apex Court",
    price: 145,
    category: "Basketball",
    image:
      "https://images.pexels.com/photos/1456706/pexels-photo-1456706.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Street Thread",
    price: 90,
    category: "Casual",
    image:
      "https://images.pexels.com/photos/3306490/pexels-photo-3306490.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Classic Derby",
    price: 160,
    category: "Lifestyle",
    image:
      "https://images.pexels.com/photos/292999/pexels-photo-292999.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Tread Master",
    price: 122,
    category: "Running",
    image:
      "https://images.pexels.com/photos/1630344/pexels-photo-1630344.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Street Runner",
    price: 99,
    category: "Casual",
    image:
      "https://images.pexels.com/photos/2759783/pexels-photo-2759783.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Classic Suede",
    price: 100,
    category: "Lifestyle",
    image:
      "https://images.pexels.com/photos/812871/pexels-photo-812871.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
  {
    name: "Campus Lace",
    price: 88,
    category: "Casual",
    image:
      "https://images.pexels.com/photos/981619/pexels-photo-981619.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=800",
  },
];

/* ---------- Build seeded product list (persisted) ---------- */
let products = loadFromStorage(STORAGE_KEY);
if (!products || !Array.isArray(products) || products.length === 0) {
  products = imagePool.map((p, idx) => ({
    id: generateId(),
    title: p.name,
    description:
      p.description || `${p.name} — premium ${p.category.toLowerCase()} shoe.`,
    price: Number(p.price) || 0,
    category: p.category || "Misc",
    likes: Math.round(Math.random() * 200),
    image: p.image,
    createdAt: Date.now() - idx * 100000,
    userAdded: false,
  }));
  saveToStorage(STORAGE_KEY, products);
}

/* ---------- Favs, likes, cart & trash ---------- */
let favorites = new Set(loadFromStorage(STORAGE_FAV) || []);
let likedSet = new Set(loadFromStorage(STORAGE_LIKES) || []);
let cart = loadFromStorage(STORAGE_CART) || [];
let trash = loadFromStorage(STORAGE_TRASH) || [];
let visibleCount = 9; // show 9 by default
let currentFilter = {
  q: "",
  category: "all",
  min: null,
  max: null,
  onlyFav: false,
};
let currentModalId = null;

/* ---------- DOM refs ---------- */
const productsGrid = document.getElementById("productsGrid");
const showMoreBtn = document.getElementById("showMoreBtn");
const searchInput = document.getElementById("searchInput");
const mobileSearchBtn = document.getElementById("mobileSearchBtn");
const mobileSearchBar = document.getElementById("mobileSearchBar");
const mobileSearchInput = document.getElementById("mobileSearchInput");
const mobileSearchClose = document.getElementById("mobileSearchClose");

const categorySelect = document.getElementById("categorySelect");
const sideCategory = document.getElementById("sideCategorySelect");
const visibleCountEl = document.getElementById("visibleCount");
const totalCountEl = document.getElementById("totalCount");
const toastWrap = document.getElementById("toastWrap");
const favViewBtn = document.getElementById("favViewBtn");
const favCountEl = document.getElementById("favCount");
const notifCountEl = document.getElementById("notifCount");
const cartCountEl = document.getElementById("cartCount");
const trashCountEl = document.getElementById("trashCount");

const productModalBackdrop = document.getElementById("productModalBackdrop");
const modalTitle = document.getElementById("modalTitle");
const modalImg = document.getElementById("modalImg");
const modalDesc = document.getElementById("modalDesc");
const modalPrice = document.getElementById("modalPrice");
const modalClose = document.getElementById("modalClose");
const modalLikeBtn = document.getElementById("modalLikeBtn");
const modalLikeIcon = document.getElementById("modalLikeIcon");
const modalDeleteBtn = document.getElementById("modalDeleteBtn");
const buyBtn = document.getElementById("buyBtn");
const addToFavFromModal = document.getElementById("addToFavFromModal");

const addBtn = document.getElementById("addBtn");
const addModalBackdrop = document.getElementById("addModalBackdrop");
const addModalClose = document.getElementById("addModalClose");
const addForm = document.getElementById("addProductForm");
const autoFillBtn = document.getElementById("autoFillBtn");
const minPrice = document.getElementById("minPrice");
const maxPrice = document.getElementById("maxPrice");
const applyPrice = document.getElementById("applyPrice");
const clearFilters = document.getElementById("clearFilters");

const cartDrawer = document.getElementById("cartDrawer");
const cartCloseBtn = document.getElementById("cartCloseBtn");
const cartItemsWrap = document.getElementById("cartItemsWrap");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const clearCartBtn = document.getElementById("clearCartBtn");
const openCartModalFromDrawer = document.getElementById(
  "openCartModalFromDrawer"
);

const cartModalBackdrop = document.getElementById("cartModalBackdrop");
const cartModalClose = document.getElementById("cartModalClose");
const cartModalItems = document.getElementById("cartModalItems");
const cartModalSubtotal = document.getElementById("cartModalSubtotal");
const cartModalCheckout = document.getElementById("cartModalCheckout");
const cartModalClear = document.getElementById("cartModalClear");

const cartBtn = document.getElementById("cartBtn");

const trashDrawer = document.getElementById("trashDrawer");
const trashCloseBtn = document.getElementById("trashCloseBtn");
const trashItemsWrap = document.getElementById("trashItemsWrap");
const restoreAllBtn = document.getElementById("restoreAllBtn");
const emptyTrashBtn = document.getElementById("emptyTrashBtn");
const trashBtn = document.getElementById("trashBtn");

const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileMenuDrawer = document.getElementById("mobileMenuDrawer");
const mobileMenuClose = document.getElementById("mobileMenuClose");
const mobileAddBtn = document.getElementById("mobileAddBtn");
const mobileFavToggle = document.getElementById("mobileFavToggle");
const mobileNotifBtn = document.getElementById("mobileNotifBtn");
const mobileCartOpen = document.getElementById("mobileCartOpen");
const mobileTrashOpen = document.getElementById("mobileTrashOpen");
const mobileProfileBtn = document.getElementById("mobileProfileBtn");

/* ---------- Init ---------- */
populateCategorySelects();
renderProductsGrid();
updateFavBadge();
updateCartBadge();
updateTrashBadge();
showMoreBtn.dataset.showing = "partial";

/* ---------- Events ---------- */
/* desktop search already wired below where we set searchInput listener */
searchInput &&
  searchInput.addEventListener("input", (e) => {
    currentFilter.q = e.target.value.trim().toLowerCase();
    visibleCount = 20;
    renderProductsGrid();
  });

/* mobile search: mirror desktop behavior */
mobileSearchInput &&
  mobileSearchInput.addEventListener("input", (e) => {
    currentFilter.q = e.target.value.trim().toLowerCase();
    // keep desktop input in sync
    if (searchInput) searchInput.value = e.target.value;
    visibleCount = 20;
    renderProductsGrid();
  });

/* mobile search open/close handlers */
mobileSearchBtn &&
  mobileSearchBtn.addEventListener("click", () => {
    mobileSearchBar.classList.remove("hidden");
    // focus mobile input
    setTimeout(() => mobileSearchInput.focus(), 60);
  });
mobileSearchClose &&
  mobileSearchClose.addEventListener("click", () => {
    mobileSearchBar.classList.add("hidden");
    mobileSearchInput.value = "";
    if (searchInput) searchInput.value = "";
    currentFilter.q = "";
    renderProductsGrid();
  });

/* category selects */
categorySelect.addEventListener("change", (e) => {
  currentFilter.category = e.target.value;
  visibleCount = 20;
  renderProductsGrid();
});
sideCategory.addEventListener("change", (e) => {
  currentFilter.category = e.target.value;
  categorySelect.value = e.target.value;
  visibleCount = 20;
  renderProductsGrid();
});

document.querySelectorAll("aside button[data-cat]").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter.category = btn.dataset.cat;
    categorySelect.value = btn.dataset.cat;
    sideCategory.value = btn.dataset.cat;
    visibleCount = 20;
    renderProductsGrid();
  });
});

/* show more */
showMoreBtn.addEventListener("click", () => {
  if (showMoreBtn.dataset.showing === "all") {
    visibleCount = 20;
    showMoreBtn.textContent = "Show all";
    showMoreBtn.dataset.showing = "partial";
  } else {
    visibleCount = products.length;
    showMoreBtn.textContent = "Show less";
    showMoreBtn.dataset.showing = "all";
  }
  renderProductsGrid();
});

/* fav view toggle */
favViewBtn.addEventListener("click", () => {
  currentFilter.onlyFav = !currentFilter.onlyFav;
  favViewBtn.classList.toggle("opacity-60", !currentFilter.onlyFav);
  visibleCount = 20;
  renderProductsGrid();
});

/* modal basic actions */
modalClose.addEventListener("click", () => closeModal());
buyBtn.addEventListener("click", () => {
  if (currentModalId) {
    addToast("Purchase successful ✅");
    notify("Bought product", `${getProduct(currentModalId).title}`);
    closeModal();
  }
});

/* Modal like toggles like + favorite */
modalLikeBtn.addEventListener("click", () => {
  if (!currentModalId) return;
  toggleUserLike(currentModalId);
  if (favorites.has(currentModalId)) favorites.delete(currentModalId);
  else favorites.add(currentModalId);
  saveToStorage(STORAGE_FAV, Array.from(favorites));
  updateFavBadge();
  modalLikeIcon.textContent =
    favorites.has(currentModalId) || likedSet.has(currentModalId) ? "❤️" : "🤍";
  renderProductsGrid();
});

/* Delete available for all products */
modalDeleteBtn.addEventListener("click", () => {
  if (!currentModalId) return;
  const p = getProduct(currentModalId);
  if (!p) return;
  const ok = confirm(`Move "${p.title}" to Trash?`);
  if (!ok) return;
  moveToTrash(currentModalId);
  addToast("Moved to Trash");
  closeModal();
});

/* Add to cart from modal */
addToFavFromModal.addEventListener("click", () => {
  if (!currentModalId) return;
  addToCart(currentModalId);
  addToast("Added to cart");
  notify("Added to cart", getProduct(currentModalId).title);
  updateCartBadge();
  renderCartDrawer();
});

/* Add modal open/close */
addBtn.addEventListener("click", openAddModal);
addModalClose.addEventListener("click", closeAddModal);

/* Mobile menu open/close and wiring menu buttons to app actions */
mobileMenuBtn.addEventListener("click", () => {
  mobileMenuDrawer.classList.remove("translate-x-full");
  mobileMenuDrawer.classList.add("translate-x-0");
  mobileMenuDrawer.classList.remove("hidden");
});
mobileMenuClose.addEventListener("click", () => {
  mobileMenuDrawer.classList.remove("translate-x-0");
  mobileMenuDrawer.classList.add("translate-x-full");
});

/* Mobile menu actions */
mobileAddBtn.addEventListener("click", () => {
  openAddModal();
  mobileMenuClose.click();
});
mobileFavToggle.addEventListener("click", () => {
  favViewBtn.click();
  mobileMenuClose.click();
});
mobileNotifBtn.addEventListener("click", () => {
  showNotifBadge();
  mobileMenuClose.click();
});
mobileCartOpen.addEventListener("click", () => {
  openCartDrawer();
  mobileMenuClose.click();
});
mobileTrashOpen.addEventListener("click", () => {
  openTrashDrawer();
  mobileMenuClose.click();
});
mobileProfileBtn.addEventListener("click", () => {
  alert("Profile clicked");
  mobileMenuClose.click();
});

/* cart and trash (desktop) toggles */
cartBtn.addEventListener("click", () => openCartDrawer());
trashBtn.addEventListener("click", () => openTrashDrawer());

/* drawer close */
cartCloseBtn.addEventListener("click", closeCartDrawer);
trashCloseBtn.addEventListener("click", closeTrashDrawer);

/* checkout & clear cart */
checkoutBtn.addEventListener("click", () => {
  if (!cart.length) return addToast("Cart is empty");
  cart = [];
  saveToStorage(STORAGE_CART, cart);
  updateCartBadge();
  renderCartDrawer();
  renderCartModal();
  addToast("Checkout successful ✅");
  notify("Checkout", "Your purchase was successful");
});
clearCartBtn.addEventListener("click", () => {
  cart = [];
  saveToStorage(STORAGE_CART, cart);
  updateCartBadge();
  renderCartDrawer();
  renderCartModal();
  addToast("Cart cleared");
});
openCartModalFromDrawer.addEventListener("click", () => {
  renderCartModal();
  cartModalBackdrop.classList.remove("hidden");
});
cartModalClose.addEventListener("click", () =>
  cartModalBackdrop.classList.add("hidden")
);
cartModalCheckout.addEventListener("click", () => {
  if (!cart.length) return addToast("Cart is empty");
  cart = [];
  saveToStorage(STORAGE_CART, cart);
  updateCartBadge();
  renderCartDrawer();
  renderCartModal();
  cartModalBackdrop.classList.add("hidden");
  addToast("Checkout successful ✅");
  notify("Checkout", "Your purchase was successful");
});
cartModalClear.addEventListener("click", () => {
  cart = [];
  saveToStorage(STORAGE_CART, cart);
  updateCartBadge();
  renderCartDrawer();
  renderCartModal();
  cartModalBackdrop.classList.add("hidden");
  addToast("Cart cleared");
});

/* Trash drawer controls */
restoreAllBtn.addEventListener("click", () => {
  if (!trash.length) return addToast("Trash is empty");
  const ok = confirm("Restore all items from Trash?");
  if (!ok) return;
  for (let i = trash.length - 1; i >= 0; i--) restoreFromTrash(trash[i].id);
  addToast("Restored all items");
});
emptyTrashBtn.addEventListener("click", () => {
  if (!trash.length) return addToast("Trash is already empty");
  const ok = confirm(
    "Permanently delete all items in Trash? This cannot be undone."
  );
  if (!ok) return;
  trash = [];
  saveToStorage(STORAGE_TRASH, trash);
  updateTrashBadge();
  renderTrashDrawer();
  addToast("Trash emptied");
});

/* backdrop clicks to close modals */
productModalBackdrop.addEventListener("click", (e) => {
  if (e.target === productModalBackdrop) closeModal();
});
addModalBackdrop.addEventListener("click", (e) => {
  if (e.target === addModalBackdrop) closeAddModal();
});
cartModalBackdrop.addEventListener("click", (e) => {
  if (e.target === cartModalBackdrop) cartModalBackdrop.classList.add("hidden");
});

/* add product form */
autoFillBtn.addEventListener("click", () => {
  document.getElementById("newProductName").value = "Custom Studio";
  document.getElementById("newProductCategory").value = "Lifestyle";
  document.getElementById("newProductPrice").value = 129;
  document.getElementById("newProductDescription").value =
    "Hand-finished canvas shoe with studio photography.";
});

addForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("newProductName").value.trim();
  if (!title) return addToast("Please enter a title");
  const category =
    document.getElementById("newProductCategory").value.trim() || "Misc";
  const price = Number(document.getElementById("newProductPrice").value) || 0;
  const desc = document.getElementById("newProductDescription").value.trim();

  const img = pickImageForDescription((desc || title).toLowerCase());
  const obj = {
    id: generateId(),
    title,
    description: desc || `Product: ${title}`,
    price,
    category,
    likes: 0,
    image: img,
    createdAt: Date.now(),
    userAdded: true,
  };
  products.unshift(obj);
  saveToStorage(STORAGE_KEY, products);
  addToast("Product added");
  renderProductsGrid();
  closeAddModal();
  addForm.reset();
});

/* price filter apply/clear */
applyPrice.addEventListener("click", () => {
  const min = minPrice.value !== "" ? Number(minPrice.value) : null;
  const max = maxPrice.value !== "" ? Number(maxPrice.value) : null;
  currentFilter.min = min !== null && !Number.isNaN(min) ? min : null;
  currentFilter.max = max !== null && !Number.isNaN(max) ? max : null;
  visibleCount = 20;
  renderProductsGrid();
});
clearFilters.addEventListener("click", () => {
  currentFilter = {
    q: "",
    category: "all",
    min: null,
    max: null,
    onlyFav: false,
  };
  searchInput.value = "";
  mobileSearchInput.value = "";
  categorySelect.value = "all";
  sideCategory.value = "all";
  minPrice.value = "";
  maxPrice.value = "";
  visibleCount = 20;
  renderProductsGrid();
});

/* ---------- Cart / trash / product logic (unchanged from before) ---------- */
/* ... for brevity the rest of your existing functions remain unchanged. We'll include them below. */

/* ---------- Cart helpers ---------- */
function addToCart(id) {
  const p = getProduct(id);
  if (!p) return;
  const existing = cart.find((ci) => ci.id === id);
  if (existing) existing.qty += 1;
  else
    cart.push({ id, qty: 1, title: p.title, price: p.price, image: p.image });
  saveToStorage(STORAGE_CART, cart);
  updateCartBadge();
  renderCartDrawer();
  renderCartModal();
}

function updateCartBadge() {
  const totalQty = cart.reduce((s, c) => s + (c.qty || 0), 0);
  if (totalQty > 0) {
    cartCountEl.classList.remove("hidden");
    cartCountEl.textContent = totalQty;
  } else cartCountEl.classList.add("hidden");
}

/* Drawer open/close & render (cart + trash) */
function openCartDrawer() {
  cartDrawer.classList.remove("translate-x-full");
  cartDrawer.classList.add("translate-x-0");
  cartDrawer.classList.remove("hidden");
  renderCartDrawer();
}
function closeCartDrawer() {
  cartDrawer.classList.remove("translate-x-0");
  cartDrawer.classList.add("translate-x-full");
}

function openTrashDrawer() {
  trashDrawer.classList.remove("translate-x-full");
  trashDrawer.classList.add("translate-x-0");
  trashDrawer.classList.remove("hidden");
  renderTrashDrawer();
}
function closeTrashDrawer() {
  trashDrawer.classList.remove("translate-x-0");
  trashDrawer.classList.add("translate-x-full");
  renderTrashDrawer();
}

/* render cart drawer */
function renderCartDrawer() {
  cartItemsWrap.innerHTML = "";
  if (!cart.length) {
    cartItemsWrap.innerHTML =
      '<div class="text-gray-500">Your cart is empty</div>';
    cartSubtotalEl.textContent = "$0.00";
    return;
  }
  cart.forEach((item) => {
    const wrapper = document.createElement("div");
    wrapper.className = "flex items-center gap-3 mb-3";
    wrapper.innerHTML = `
      <img src="${item.image}" class="w-16 h-16 object-cover rounded" />
      <div class="flex-1">
        <div class="font-medium">${escapeHtml(item.title)}</div>
        <div class="text-sm text-gray-500">$${Number(item.price).toFixed(
          2
        )}</div>
        <div class="mt-2 flex items-center gap-2">
          <button class="qty-decrease px-2 py-1 border rounded">-</button>
          <div class="px-3">${item.qty}</div>
          <button class="qty-increase px-2 py-1 border rounded">+</button>
          <button class="ml-3 text-sm text-red-600 remove-item">Remove</button>
        </div>
      </div>
    `;
    wrapper.querySelector(".qty-decrease").addEventListener("click", () => {
      if (item.qty > 1) item.qty -= 1;
      else cart = cart.filter((ci) => ci.id !== item.id);
      saveToStorage(STORAGE_CART, cart);
      updateCartBadge();
      renderCartDrawer();
      renderCartModal();
    });
    wrapper.querySelector(".qty-increase").addEventListener("click", () => {
      item.qty += 1;
      saveToStorage(STORAGE_CART, cart);
      updateCartBadge();
      renderCartDrawer();
      renderCartModal();
    });
    wrapper.querySelector(".remove-item").addEventListener("click", () => {
      cart = cart.filter((ci) => ci.id !== item.id);
      saveToStorage(STORAGE_CART, cart);
      updateCartBadge();
      renderCartDrawer();
      renderCartModal();
    });
    cartItemsWrap.appendChild(wrapper);
  });
  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  cartSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;
}

function renderCartModal() {
  cartModalItems.innerHTML = "";
  if (!cart.length) {
    cartModalItems.innerHTML =
      '<div class="text-gray-500">Your cart is empty</div>';
    cartModalSubtotal.textContent = "$0.00";
    return;
  }
  cart.forEach((item) => {
    const el = document.createElement("div");
    el.className = "flex items-center gap-3 mb-3";
    el.innerHTML = `
      <img src="${item.image}" class="w-16 h-16 object-cover rounded" />
      <div class="flex-1">
        <div class="font-medium">${escapeHtml(item.title)}</div>
        <div class="text-sm text-gray-500">$${Number(item.price).toFixed(
          2
        )} × ${item.qty}</div>
      </div>
    `;
    cartModalItems.appendChild(el);
  });
  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  cartModalSubtotal.textContent = `$${subtotal.toFixed(2)}`;
}

/* Trash helpers */
function moveToTrash(id) {
  const p = getProduct(id);
  if (!p) return;
  const trashed = { ...p, deletedAt: Date.now() };
  trash.unshift(trashed);
  saveToStorage(STORAGE_TRASH, trash);
  products = products.filter((x) => x.id !== id);
  saveToStorage(STORAGE_KEY, products);
  if (favorites.has(id)) {
    favorites.delete(id);
    saveToStorage(STORAGE_FAV, Array.from(favorites));
  }
  if (likedSet.has(id)) {
    likedSet.delete(id);
    saveToStorage(STORAGE_LIKES, Array.from(likedSet));
  }
  cart = cart.filter((ci) => ci.id !== id);
  saveToStorage(STORAGE_CART, cart);
  updateFavBadge();
  updateCartBadge();
  updateTrashBadge();
  renderProductsGrid();
  renderCartDrawer();
  renderTrashDrawer();
}

function restoreFromTrash(id) {
  const itemIndex = trash.findIndex((t) => t.id === id);
  if (itemIndex === -1) return;
  const item = trash[itemIndex];
  const restored = { ...item };
  delete restored.deletedAt;
  products.unshift(restored);
  saveToStorage(STORAGE_KEY, products);
  trash.splice(itemIndex, 1);
  saveToStorage(STORAGE_TRASH, trash);
  updateTrashBadge();
  renderProductsGrid();
  renderTrashDrawer();
  populateCategorySelects();
}

function permanentlyDeleteFromTrash(id) {
  const idx = trash.findIndex((t) => t.id === id);
  if (idx === -1) return;
  trash.splice(idx, 1);
  saveToStorage(STORAGE_TRASH, trash);
  updateTrashBadge();
  renderTrashDrawer();
}

function renderTrashDrawer() {
  trashItemsWrap.innerHTML = "";
  if (!trash.length) {
    trashItemsWrap.innerHTML =
      '<div class="text-gray-500">Trash is empty</div>';
    return;
  }
  trash.forEach((item) => {
    const wrapper = document.createElement("div");
    wrapper.className = "flex items-start gap-3 mb-4";
    wrapper.innerHTML = `
      <img src="${item.image}" class="w-20 h-20 object-cover rounded" />
      <div class="flex-1">
        <div class="font-medium">${escapeHtml(item.title)}</div>
        <div class="text-sm text-gray-500">${escapeHtml(
          item.category
        )} • $${Number(item.price).toFixed(2)}</div>
        <div class="mt-2 flex gap-2">
          <button class="restore-btn px-3 py-1 border rounded text-sm">Restore</button>
          <button class="delete-perm-btn px-3 py-1 bg-red-600 text-white rounded text-sm">Delete permanently</button>
        </div>
      </div>
    `;
    wrapper.querySelector(".restore-btn").addEventListener("click", () => {
      restoreFromTrash(item.id);
      addToast("Item restored");
    });
    wrapper.querySelector(".delete-perm-btn").addEventListener("click", () => {
      const ok = confirm(
        `Permanently delete "${item.title}"? This cannot be undone.`
      );
      if (!ok) return;
      permanentlyDeleteFromTrash(item.id);
      addToast("Deleted permanently");
    });
    trashItemsWrap.appendChild(wrapper);
  });
}

/* Product rendering & interactions */
function renderProductsGrid() {
  const filtered = products.filter((p) => {
    if (currentFilter.onlyFav && !favorites.has(p.id)) return false;
    if (
      currentFilter.category &&
      currentFilter.category !== "all" &&
      p.category !== currentFilter.category
    )
      return false;
    if (currentFilter.q) {
      const q = currentFilter.q;
      if (
        !(
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
        )
      )
        return false;
    }
    if (currentFilter.min !== null && p.price < currentFilter.min) return false;
    if (currentFilter.max !== null && p.price > currentFilter.max) return false;
    return true;
  });

  totalCountEl.textContent = filtered.length;
  const toShow = filtered.slice(0, visibleCount);
  visibleCountEl.textContent = toShow.length;

  productsGrid.innerHTML = "";
  toShow.forEach((p) => {
    const card = document.createElement("article");
    card.className =
      "bg-white rounded-lg shadow p-3 flex flex-col cursor-pointer hover:shadow-md";
    card.innerHTML = `
      <div class="relative">
        <img src="${p.image}" alt="${escapeHtml(
      p.title
    )}" class="w-full h-44 object-cover rounded" />
        <button class="heart absolute top-2 right-2 bg-white/70 p-2 rounded-full shadow" data-id="${
          p.id
        }">${favorites.has(p.id) ? "❤️" : "🤍"}</button>
      </div>
      <h4 class="mt-3 font-medium" title="${escapeHtml(p.title)}">${escapeHtml(
      p.title
    )}</h4>
      <div class="text-sm text-gray-500">${escapeHtml(p.category)}</div>
      <div class="mt-3 flex items-center justify-between">
        <div class="font-bold">$${Number(p.price).toFixed(2)}</div>
        <div class="text-sm text-gray-500">⭐ <span class="likes-count">${
          p.likes
        }</span></div>
      </div>
    `;

    card.addEventListener("click", (e) => {
      if (e.target.closest(".heart")) return;
      openProductModal(p.id);
    });

    const heartBtn = card.querySelector(".heart");
    heartBtn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (favorites.has(p.id)) {
        favorites.delete(p.id);
        addToast("Removed from favorites");
      } else {
        favorites.add(p.id);
        addToast("Added to favorites");
      }
      saveToStorage(STORAGE_FAV, Array.from(favorites));
      updateFavBadge();
      renderProductsGrid();
    });

    productsGrid.appendChild(card);
  });

  showMoreBtn.style.display = filtered.length > 20 ? "inline-block" : "none";
  showMoreBtn.dataset.showing =
    visibleCount >= products.length ? "all" : "partial";
  showMoreBtn.textContent =
    showMoreBtn.dataset.showing === "all" ? "Show less" : "Show all";

  populateCategorySelects();
}

/* Helpers & toggles */
function populateCategorySelects() {
  const cats = Array.from(new Set(products.map((p) => p.category)));
  const value = categorySelect.value || "all";
  categorySelect.innerHTML =
    '<option value="all">All categories</option>' +
    cats.map((c) => `<option value="${c}">${c}</option>`).join("");
  sideCategory.innerHTML =
    '<option value="all">All</option>' +
    cats.map((c) => `<option value="${c}">${c}</option>`).join("");
  categorySelect.value = value;
  sideCategory.value = value;
}

function toggleUserLike(id) {
  const p = getProduct(id);
  if (!p) return;
  if (likedSet.has(id)) {
    likedSet.delete(id);
    p.likes = Math.max(0, (p.likes || 0) - 1);
    addToast("Removed like");
  } else {
    likedSet.add(id);
    p.likes = (p.likes || 0) + 1;
    addToast("You liked " + p.title);
    notify("Product liked", p.title);
  }
  saveToStorage(STORAGE_LIKES, Array.from(likedSet));
  saveToStorage(STORAGE_KEY, products);
  renderProductsGrid();
}

function toggleFavorite(id) {
  if (favorites.has(id)) {
    favorites.delete(id);
    addToast("Removed from favorites");
  } else {
    favorites.add(id);
    addToast("Added to favorites");
  }
  saveToStorage(STORAGE_FAV, Array.from(favorites));
}

function updateFavBadge() {
  const n = favorites.size;
  if (n > 0) {
    favCountEl.classList.remove("hidden");
    favCountEl.textContent = n;
  } else favCountEl.classList.add("hidden");
}
function updateTrashBadge() {
  const n = trash.length;
  if (n > 0) {
    trashCountEl.classList.remove("hidden");
    trashCountEl.textContent = n;
  } else trashCountEl.classList.add("hidden");
}

/* Modal open/close */
function openProductModal(id) {
  const p = getProduct(id);
  if (!p) return;
  currentModalId = id;
  modalTitle.textContent = p.title;
  modalImg.src = p.image;
  modalDesc.textContent = p.description;
  modalPrice.textContent = `$${Number(p.price).toFixed(2)}`;
  // show delete for ALL items
  modalDeleteBtn.classList.remove("hidden");
  modalLikeIcon.textContent =
    favorites.has(id) || likedSet.has(id) ? "❤️" : "🤍";
  productModalBackdrop.classList.remove("hidden");
}

function closeModal() {
  productModalBackdrop.classList.add("hidden");
  currentModalId = null;
}
function openAddModal() {
  addModalBackdrop.classList.remove("hidden");
}
function closeAddModal() {
  addModalBackdrop.classList.add("hidden");
}

function getProduct(id) {
  return products.find((p) => p.id === id);
}

/* Toast + Notifications */
function addToast(text) {
  const el = document.createElement("div");
  el.className = "bg-black text-white px-4 py-2 rounded shadow";
  el.textContent = text;
  toastWrap.prepend(el);
  setTimeout(() => {
    el.style.opacity = "0.0";
    setTimeout(() => el.remove(), 300);
  }, 3000);
}

function notify(title, body) {
  try {
    if ("Notification" in window) {
      if (Notification.permission === "granted") {
        new Notification(title, { body });
        showNotifBadge();
      } else if (Notification.permission !== "denied") {
        Notification.requestPermission().then((perm) => {
          if (perm === "granted") {
            new Notification(title, { body });
            showNotifBadge();
          }
        });
      }
    }
  } catch (e) {
    console.warn("Notification failed", e);
  }
}
function showNotifBadge() {
  notifCountEl.classList.remove("hidden");
  const cur = Number(notifCountEl.textContent || 0) || 0;
  notifCountEl.textContent = cur + 1;
}

/* Utilities */
function saveToStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.warn(e);
  }
}
function loadFromStorage(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function pickImageForDescription(text) {
  text = (text || "").toLowerCase();
  const tokens = text.split(/\W+/).filter(Boolean);
  for (const t of tokens) {
    for (const obj of imagePool) {
      if (
        (obj.name || "").toLowerCase().includes(t) ||
        (obj.category || "").toLowerCase().includes(t)
      )
        return obj.image;
    }
  }
  return imagePool[Math.floor(Math.random() * imagePool.length)].image;
}

function generateId() {
  return "p" + Math.random().toString(36).slice(2, 9);
}
function escapeHtml(s) {
  return (s || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
