// سنة الفوتر
document.getElementById('year').textContent = new Date().getFullYear();

// Products Page logic
const productsGrid = document.getElementById('products-grid');
const productsLoading = document.getElementById('products-loading');
const productsError = document.getElementById('products-error');
function renderProducts(products) {
  productsGrid.innerHTML = products.map((product, i) => `
    <div class="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center card" style="animation-delay:${i*0.08}s">
      <img src="${product.image}" alt="${product.title}" class="w-32 h-40 object-contain mb-4 rounded-lg bg-gray-50 shadow-sm">
      <div class="font-semibold text-lg text-gray-800 text-center mb-2 line-clamp-2 min-h-[3rem]">${product.title}</div>
      <div class="text-blue-500 font-bold text-xl mb-4">$${product.price}</div>
      <button class="mt-auto px-6 py-2 bg-gradient-to-r from-blue-400 to-green-400 text-white rounded-full font-medium shadow hover:from-green-400 hover:to-blue-400 transition">Add to Cart</button>
    </div>
  `).join('');
}
function fetchProducts() {
  productsLoading.style.display = '';
  productsError.classList.add('hidden');
  fetch('https://fakestoreapi.com/products')
    .then(res => res.json())
    .then(data => {
      productsLoading.style.display = 'none';
      renderProducts(data.slice(0, 10));
    })
    .catch(() => {
      productsLoading.style.display = 'none';
      productsError.textContent = 'Failed to load products. Please try again later.';
      productsError.classList.remove('hidden');
    });
}
fetchProducts();

// Image Slider logic (auto-slide)
const sliderImages = [
  'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1469398715555-76331a6c7fa0?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1200&q=80'
];
let sliderIndex = 0;
const sliderImage = document.getElementById('slider-image');
const sliderPrev = document.getElementById('slider-prev');
const sliderNext = document.getElementById('slider-next');
const sliderIndicators = document.getElementById('slider-indicators');
let sliderInterval;
function updateSlider() {
  sliderImage.src = sliderImages[sliderIndex];
  sliderIndicators.innerHTML = sliderImages.map((_, i) =>
    `<span class="inline-block w-3 h-3 rounded-full mx-1 ${i === sliderIndex ? 'bg-blue-500' : 'bg-gray-300'}"></span>`
  ).join('');
  sliderPrev.disabled = sliderIndex === 0;
  sliderNext.disabled = sliderIndex === sliderImages.length - 1;
}
function startSliderAuto() {
  clearInterval(sliderInterval);
  sliderInterval = setInterval(() => {
    sliderIndex = (sliderIndex + 1) % sliderImages.length;
    updateSlider();
  }, 4000);
}
sliderPrev.addEventListener('click', () => {
  if (sliderIndex > 0) {
    sliderIndex--;
    updateSlider();
    startSliderAuto();
  }
});
sliderNext.addEventListener('click', () => {
  if (sliderIndex < sliderImages.length - 1) {
    sliderIndex++;
    updateSlider();
    startSliderAuto();
  }
});
// Show first image on load and start auto-slide
updateSlider();
startSliderAuto();
sliderImage.onerror = function() {
  this.src = 'https://via.placeholder.com/1200x400?text=Image+Not+Found';
};

// Contact form (no backend, just prevent reload)
document.querySelector('#contact form').addEventListener('submit', e => {
  e.preventDefault();
  alert('Thank you for contacting us!');
  e.target.reset();
});

// Burger menu functionality for mobile
const burger = document.getElementById('burger');
const navList = document.querySelector('nav ul');

burger.addEventListener('click', () => {
  navList.classList.toggle('open-mobile-nav');
});

// Close menu when clicking a link (on mobile)
document.querySelectorAll('nav ul li a').forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth < 768) {
      navList.classList.remove('open-mobile-nav');
    }
  });
});

// Cart logic
let cart = [];
const cartBtn = document.getElementById('cart-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartCount = document.getElementById('cart-count');
const cartItems = document.getElementById('cart-items');
const closeCart = document.getElementById('close-cart');
const clearCart = document.getElementById('clear-cart');

function updateCartCount() {
  cartCount.textContent = cart.length;
}

function renderCart() {
  if (cart.length === 0) {
    cartItems.innerHTML = '<div class="text-gray-500 text-center mt-8">Your cart is empty.</div>';
  } else {
    cartItems.innerHTML = cart.map((item, i) => `
      <div class="flex items-center justify-between mb-4 border-b pb-2">
        <div class="flex items-center gap-3">
          <img src="${item.image}" alt="${item.title}" class="w-12 h-12 object-contain rounded shadow">
          <div>
            <div class="font-semibold text-gray-800 text-sm">${item.title}</div>
            <div class="text-blue-500 font-bold">$${item.price}</div>
          </div>
        </div>
        <button class="text-red-500 hover:text-red-700 font-bold text-lg remove-item" data-index="${i}">&times;</button>
      </div>
    `).join('');
  }
}

function openCart() {
  cartSidebar.classList.add('open');
  cartOverlay.classList.add('open');
}
function closeCartSidebar() {
  cartSidebar.classList.remove('open');
  cartOverlay.classList.remove('open');
}

cartBtn.addEventListener('click', openCart);
closeCart.addEventListener('click', closeCartSidebar);
cartOverlay.addEventListener('click', closeCartSidebar);
clearCart.addEventListener('click', () => {
  cart = [];
  updateCartCount();
  renderCart();
});

cartItems.addEventListener('click', e => {
  if (e.target.classList.contains('remove-item')) {
    const idx = +e.target.dataset.index;
    cart.splice(idx, 1);
    updateCartCount();
    renderCart();
  }
});

// Add to Cart buttons
function addCartButtons() {
  document.querySelectorAll('#products-grid .card button').forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      const productCards = document.querySelectorAll('#products-grid .card');
      const card = productCards[idx];
      const img = card.querySelector('img').src;
      const title = card.querySelector('.font-semibold').textContent;
      const price = card.querySelector('.text-blue-500').textContent.replace('$','');
      cart.push({ image: img, title, price });
      updateCartCount();
      renderCart();
    });
  });
}
// Call after products render
const origRenderProducts = renderProducts;
renderProducts = function(products) {
  origRenderProducts(products);
  addCartButtons();
}; 