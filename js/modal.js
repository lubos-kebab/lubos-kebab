let currentUser = JSON.parse(localStorage.getItem('lubos_user')) || null;
let cart = JSON.parse(localStorage.getItem('lubos_cart')) || [];
let selectedItemObj = null;

// =========================================================================
// 🔑 YOUR EMAILJS CONFIGURATION
// =========================================================================
const EMAILJS_PUBLIC_KEY = "yhHp-a4IXFCrMkrMZ";  
const EMAILJS_SERVICE_ID = "service_5334n38";  
const EMAILJS_TEMPLATE_ID = "template_3y3d31h";
// =========================================================================

const defaultMenuData = [
  { id: 1, name: 'Lamb Doner', category: 'kebabs', price: 8.99, img: 'assets/images/lamb-doner.png', desc: 'Served with Fresh Salad & Sauce Choices' },
  { id: 2, name: 'Chicken Doner', category: 'kebabs', price: 8.99, img: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=600&q=80', desc: 'Served with Fresh Salad & Sauce Choices' },
  { id: 3, name: 'Mix Doner', category: 'kebabs', price: 9.99, img: 'assets/images/mix-doner.png', desc: 'Lamb & Chicken Doner with Salad & Sauce' },
  { id: 4, name: 'Chicken Shish', category: 'kebabs', price: 8.99, img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80', desc: 'All Kebabs are Served with Salad & Sauce' },
  { id: 5, name: 'Lamb Doner Burger', category: 'burgers', price: 6.99, img: 'assets/images/lamb-doner-burger.jpg', desc: 'Served with fresh salad and choice of sauce' },
  { id: 6, name: 'Chicken Burger', category: 'burgers', price: 6.50, img: 'assets/images/chicken-burger.png', desc: 'Crispy fried chicken fillet served with fresh salad & mayonnaise' },
  { id: 16, name: 'Beef Burger', category: 'burgers', price: 6.50, img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80', desc: '100% Beef patty served with fresh salad & sauce' },
  { id: 11, name: 'Chicken Doner Burger', category: 'burgers', price: 6.99, img: 'assets/images/new-chicken-burger.png', desc: 'Served with fresh salad and choice of sauce' },
  { id: 12, name: '8 Pcs Chicken Nuggets', category: 'sides', price: 5.99, img: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=400&q=80', desc: '8 Crispy chicken nuggets served with sauces' },
  { id: 13, name: '8 pcs Onion Rings', category: 'sides', price: 3.50, img: 'https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=400&q=80', desc: '8 Crispy golden onion rings' },
  { id: 14, name: 'Chips', category: 'sides', price: 3.50, largePrice: 4.50, hasPortions: true, img: 'assets/images/chips.jpg', desc: 'Freshly fried golden chips' },
  { id: 15, name: 'Chips & Cheese', category: 'sides', price: 4.50, largePrice: 5.50, hasPortions: true, img: 'assets/images/chips-and-cheese.jpg', desc: 'Golden chips topped with melted cheese' },
  { id: 17, name: 'Mayonnaise Pot', category: 'sauces', price: 0.70, img: 'assets/images/Pot-of-sauces.png', desc: '2oz Pot of Creamy Mayonnaise' },
  { id: 18, name: 'Garlic Mayo Pot', category: 'sauces', price: 0.70, img: 'assets/images/Pot-of-sauces.png', desc: '2oz Pot of Homemade Garlic Mayo' },
  { id: 19, name: 'Mint Sauce Pot', category: 'sauces', price: 0.70, img: 'assets/images/Pot-of-sauces.png', desc: '2oz Pot of Fresh Mint Sauce' },
  { id: 20, name: 'Chilli Sauce Pot', category: 'sauces', price: 0.70, img: 'assets/images/Pot-of-sauces.png', desc: '2oz Pot of Spicy Chilli Sauce' },
  { id: 21, name: 'BBQ Sauce Pot', category: 'sauces', price: 0.70, img: 'assets/images/Pot-of-sauces.png', desc: '2oz Pot of Smoky BBQ Sauce' },
  { id: 22, name: 'Burger Sauce Pot', category: 'sauces', price: 0.70, img: 'assets/images/Pot-of-sauces.png', desc: '2oz Pot of Classic Burger Sauce' },
  { id: 23, name: 'Relish Pot', category: 'sauces', price: 0.70, img: 'assets/images/Pot-of-sauces.png', desc: '2oz Pot of Sweet & Tangy Relish' },
  { id: 24, name: 'Sweet Chilli Pot', category: 'sauces', price: 0.70, img: 'assets/images/Pot-of-sauces.png', desc: '2oz Pot of Sweet Chilli Sauce' },
  { id: 7, name: 'Coca-Cola (330ml)', category: 'drinks', price: 1.50, img: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=400&q=80', desc: 'Chilled soft drink' },
  { id: 8, name: 'Pepsi (330ml)', category: 'drinks', price: 1.50, img: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=400&q=80', desc: 'Chilled soft drink' },
  { id: 9, name: 'Fanta Orange (330ml)', category: 'drinks', price: 1.50, img: 'https://images.unsplash.com/photo-1624517452488-04869289c4ca?auto=format&fit=crop&w=400&q=80', desc: 'Chilled soft drink' },
  { id: 10, name: 'Sprite (330ml)', category: 'drinks', price: 1.50, img: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?auto=format&fit=crop&w=400&q=80', desc: 'Chilled soft drink' }
];

let menuData = JSON.parse(localStorage.getItem('lubos_menu'));
if (!Array.isArray(menuData) || menuData.length === 0) {
  menuData = defaultMenuData;
  localStorage.setItem('lubos_menu', JSON.stringify(menuData));
}

let currentActiveCategory = 'kebabs';
let currentSearchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
  if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }

  const modalHTML = `
    <!-- OPTION SELECTION MODAL -->
    <div class="modal-overlay" id="optionModal">
      <div class="modal-card" style="text-align: left; max-width: 650px;">
        <span class="close-modal" onclick="closeModals()">&times;</span>
        <h2 id="optTitle" style="text-align: center;">Customize Item</h2>
        <div id="dynamicModalFields"></div>
        <div style="margin-top: 15px;">
          <label style="font-weight: bold; display: block; margin-bottom: 5px; font-size: 13px;">Special Instructions / Notes:</label>
          <input type="text" id="itemSpecialNotes" placeholder="e.g. Separate sauce, extra crispy..." style="width: 100%; padding: 10px; font-size: 13px; border: 1px solid #ccc; border-radius: 4px;">
        </div>
        <button class="btn-red" style="margin-top: 15px;" onclick="confirmAddToCart()">ADD TO BASKET</button>
      </div>
    </div>

    <!-- LOGIN MODAL -->
    <div class="modal-overlay" id="loginModal">
      <div class="modal-card">
        <span class="close-modal" onclick="closeModals()">&times;</span>
        <h2>Login to Lubo's Kebab</h2>
        <form onsubmit="handleLogin(event)">
          <div class="input-group"><i class="fa-regular fa-user"></i><input type="text" id="loginEmail" placeholder="Username or E-Mail" required></div>
          <div class="input-group"><i class="fa-solid fa-lock"></i><input type="password" id="loginPass" placeholder="Password" required></div>
          <button type="submit" class="btn-red">LOGIN</button>
        </form>
      </div>
    </div>

    <!-- REGISTER MODAL -->
    <div class="modal-overlay" id="registerModal">
      <div class="modal-card">
        <span class="close-modal" onclick="closeModals()">&times;</span>
        <h2>Register - Lubo's Kebab</h2>
        <form onsubmit="handleRegister(event)">
          <div class="input-group"><i class="fa-regular fa-user"></i><input type="text" id="regName" placeholder="Name / Username" required></div>
          <div class="input-group"><i class="fa-regular fa-envelope"></i><input type="email" id="regEmail" placeholder="Your E-Mail" required></div>
          <div class="input-group"><i class="fa-solid fa-phone"></i><input type="text" id="regPhone" placeholder="Telephone" required></div>
          <div class="input-group"><i class="fa-solid fa-lock"></i><input type="password" id="regPass" placeholder="Password" required></div>
          <button type="submit" class="btn-red">REGISTER NOW</button>
        </form>
      </div>
    </div>

    <!-- EMAIL VERIFICATION MODAL -->
    <div class="modal-overlay" id="verifyModal">
      <div class="modal-card" style="text-align: center;" id="verifyModalContent">
        <span class="close-modal" onclick="closeModals()">&times;</span>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', modalHTML);

  const urlParams = new URLSearchParams(window.location.search);
  const verifyToken = urlParams.get('verify_token');
  const verifyEmail = urlParams.get('email');

  if (verifyToken && verifyEmail) {
    const storedUser = JSON.parse(localStorage.getItem('registered_user_' + verifyEmail));
    if (storedUser && storedUser.token === verifyToken) {
      storedUser.isVerified = true;
      localStorage.setItem('registered_user_' + verifyEmail, JSON.stringify(storedUser));
      alert("Email verified successfully! You can now log in.");
      window.location.href = window.location.pathname; 
    } else {
      alert("Invalid or expired verification link.");
    }
  }

  updateCartCount();
  updateAuthUI();

  if (window.firebase && typeof firebase.auth === 'function') {
    firebase.auth().onAuthStateChanged((fbUser) => {
      if (fbUser) {
        const prev = JSON.parse(localStorage.getItem('lubos_user')) || {};
        const displayName = prev.name || fbUser.displayName || (fbUser.email ? fbUser.email.split('@')[0] : 'User');
        currentUser = {
          name: displayName,
          email: fbUser.email,
          uid: fbUser.uid,
          isVerified: true
        };
        localStorage.setItem('lubos_user', JSON.stringify(currentUser));
      } else {
        currentUser = null;
        localStorage.removeItem('lubos_user');
      }
      updateAuthUI();
      if (typeof renderOrdersPage === 'function') {
        renderOrdersPage();
      }
    });
  }
  
  if (document.getElementById('productGrid')) {
    filterCategory('kebabs');
  }

  if (typeof renderCheckoutPage === 'function') {
    renderCheckoutPage();
  }
});

function openModal(id) { closeModals(); document.getElementById(id).classList.add('active'); }
function closeModals() { document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active')); }

function filterCategory(cat, element) {
  currentActiveCategory = cat;
  if (element) {
    document.querySelectorAll('.sidebar-list li').forEach(li => li.classList.remove('active'));
    element.parentElement.classList.add('active');
  }
  renderProductGrid();
}

function handleSearchInput(query) {
  currentSearchQuery = query.toLowerCase().trim();
  renderProductGrid();
}

function renderProductGrid() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  let filtered = menuData.filter(item => item.category === currentActiveCategory);
  if (currentSearchQuery) {
    filtered = menuData.filter(item => 
      item.name.toLowerCase().includes(currentSearchQuery) || 
      (item.desc && item.desc.toLowerCase().includes(currentSearchQuery)) ||
      item.category.toLowerCase().includes(currentSearchQuery)
    );
  }

  if (filtered.length === 0) {
    grid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: #aaa; padding: 40px 0;">No menu items found matching your search.</p>';
    return;
  }

  grid.innerHTML = filtered.map(item => {
    let priceDisplay = `£${item.price.toFixed(2)}`;
    if (item.category === 'kebabs') {
      priceDisplay = `£${item.price.toFixed(2)}–£${(item.price + 1.51).toFixed(2)}`;
    } else if (item.hasPortions) {
      priceDisplay = `£${item.price.toFixed(2)}–£${item.largePrice.toFixed(2)}`;
    }

    return `
      <div class="product-card">
        <button class="add-btn" onclick="openCustomizer(${item.id})">+</button>
        <img class="product-img" src="${item.img}" alt="${item.name}">
        <h3 class="product-title">${item.name}</h3>
        <p class="product-desc">${item.desc || ''}</p>
        <div class="product-price">${priceDisplay}</div>
      </div>
    `;
  }).join('');
}

function openCustomizer(id) {
  const shopStatus = localStorage.getItem('lubos_shop_open');
  const isShopOpen = shopStatus === null ? true : JSON.parse(shopStatus);

  if (!isShopOpen) {
    alert("Sorry, Lubo's Kebab is currently closed for online orders. Please check back later!");
    return;
  }

  if (!currentUser) {
    alert("You must be logged in to place an order!");
    openModal('loginModal');
    return;
  }

  selectedItemObj = menuData.find(item => item.id === id);
  if (!selectedItemObj) return;

  document.getElementById('optTitle').innerText = selectedItemObj.name;
  document.getElementById('itemSpecialNotes').value = '';
  const fieldsContainer = document.getElementById('dynamicModalFields');

  if (selectedItemObj.category === 'sauces') {
    fieldsContainer.innerHTML = `
      <div style="margin: 20px 0;">
        <label style="font-weight: bold; display: block; margin-bottom: 8px;">Select Quantity:</label>
        <select id="optQty" style="width: 100%; padding: 10px; font-size: 14px;">
          <option value="1">1 Pot (£${selectedItemObj.price.toFixed(2)})</option>
          <option value="2">2 Pots (£${(selectedItemObj.price * 2).toFixed(2)})</option>
          <option value="3">3 Pots (£${(selectedItemObj.price * 3).toFixed(2)})</option>
          <option value="4">4 Pots (£${(selectedItemObj.price * 4).toFixed(2)})</option>
        </select>
      </div>
    `;
  } else if (selectedItemObj.category === 'drinks') {
    fieldsContainer.innerHTML = `
      <div style="margin: 20px 0;">
        <label style="font-weight: bold; display: block; margin-bottom: 8px;">Select Quantity:</label>
        <select id="optQty" style="width: 100%; padding: 10px; font-size: 14px;">
          <option value="1">1 Can (£${selectedItemObj.price.toFixed(2)})</option>
          <option value="2">2 Cans (£${(selectedItemObj.price * 2).toFixed(2)})</option>
          <option value="3">3 Cans (£${(selectedItemObj.price * 3).toFixed(2)})</option>
          <option value="4">4 Cans (£${(selectedItemObj.price * 4).toFixed(2)})</option>
        </select>
      </div>
    `;
  } else if (selectedItemObj.category === 'kebabs') {
    const regularPrice = selectedItemObj.price;
    const largePrice = selectedItemObj.price + 1.51;
    fieldsContainer.innerHTML = `
      <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 15px; margin: 15px 0;">
        <div>
          <label style="font-weight: bold; display: block; margin-bottom: 8px;">Size Option:</label>
          <label><input type="radio" name="kebabSize" value="Regular" data-price="${regularPrice}" checked> Regular (£${regularPrice.toFixed(2)})</label><br>
          <label><input type="radio" name="kebabSize" value="Large" data-price="${largePrice}"> Large (£${largePrice.toFixed(2)})</label>
        </div>
        <div>
          <label style="font-weight: bold; display: block; margin-bottom: 8px;">Salad Selection:</label>
          <label><input type="checkbox" class="opt-salad" value="Lettuce" checked> Lettuce</label><br>
          <label><input type="checkbox" class="opt-salad" value="Onion" checked> Onion</label><br>
          <label><input type="checkbox" class="opt-salad" value="Tomatoes" checked> Tomatoes</label><br>
          <label><input type="checkbox" class="opt-salad" value="Pickled Peppers"> Pickled Peppers</label>
        </div>
        <div>
          <label style="font-weight: bold; display: block; margin-bottom: 2px;">Sauce Choices:</label>
          <span style="font-size: 11px; color: #e74c3c; font-weight: bold; display: block; margin-bottom: 6px;">(Max 2 sauces)</span>
          <label><input type="checkbox" class="opt-sauce-check" value="Mayonnaise"> Mayonnaise</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Garlic Mayo"> Garlic Mayo</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Mint Sauce"> Mint Sauce</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Chilli Sauce"> Chilli Sauce</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="BBQ Sauce"> BBQ Sauce</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Burger Sauce"> Burger Sauce</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Relish"> Relish</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Sweet Chilli"> Sweet Chilli</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Ketchup"> Ketchup</label>
        </div>
      </div>
    `;
  } else if (selectedItemObj.hasPortions) {
    fieldsContainer.innerHTML = `
      <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 15px; margin: 15px 0;">
        <div>
          <label style="font-weight: bold; display: block; margin-bottom: 2px;">Sauces:</label>
          <span style="font-size: 11px; color: #e74c3c; font-weight: bold; display: block; margin-bottom: 6px;">(Max 2 sauces)</span>
          <label><input type="checkbox" class="opt-sauce-check" value="Ketchup"> Ketchup</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Mayonnaise"> Mayonnaise</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Garlic Mayo"> Garlic Mayo</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Mint Sauce"> Mint Sauce</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Chilli Sauce"> Chilli Sauce</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="BBQ Sauce"> BBQ Sauce</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Burger Sauce"> Burger Sauce</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Relish"> Relish</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Sweet Chilli"> Sweet Chilli</label>
        </div>
        <div>
          <label style="font-weight: bold; display: block; margin-bottom: 8px;">Portions:</label>
          <label><input type="radio" name="portionChoice" value="Small" data-price="${selectedItemObj.price}" checked> Small £${selectedItemObj.price.toFixed(2)}</label><br>
          <label><input type="radio" name="portionChoice" value="Large" data-price="${selectedItemObj.largePrice}"> Large £${selectedItemObj.largePrice.toFixed(2)}</label>
        </div>
        <div>
          <label style="font-weight: bold; display: block; margin-bottom: 8px;">Other:</label>
          <label><input type="checkbox" class="opt-other-check" value="Salt"> Salt</label><br>
          <label><input type="checkbox" class="opt-other-check" value="Vinegar"> Vinegar</label>
        </div>
      </div>
    `;
  } else if (selectedItemObj.category === 'sides') {
    fieldsContainer.innerHTML = `
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin: 15px 0;">
        <div>
          <label style="font-weight: bold; display: block; margin-bottom: 2px;">Sauces:</label>
          <span style="font-size: 11px; color: #e74c3c; font-weight: bold; display: block; margin-bottom: 6px;">(Max 2 sauces)</span>
          <label><input type="checkbox" class="opt-sauce-check" value="Ketchup"> Ketchup</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Mayonnaise"> Mayonnaise</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Garlic Mayo"> Garlic Mayo</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Mint Sauce"> Mint Sauce</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Chilli Sauce"> Chilli Sauce</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="BBQ Sauce"> BBQ Sauce</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Burger Sauce"> Burger Sauce</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Relish"> Relish</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Sweet Chilli"> Sweet Chilli</label>
        </div>
        <div>
          <label style="font-weight: bold; display: block; margin-bottom: 8px;">Choose Options:</label>
          <label><input type="checkbox" id="optExtraCheese" value="Extra Cheese"> Extra Cheese</label>
        </div>
      </div>
      <input type="hidden" id="optSize" value="Standard">
    `;
  } else if (selectedItemObj.category === 'burgers') {
    fieldsContainer.innerHTML = `
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin: 15px 0;">
        <div>
          <label style="font-weight: bold; display: block; margin-bottom: 8px;">Salad Options:</label>
          <label><input type="checkbox" class="opt-salad" value="White Cab"> White Cab</label><br>
          <label><input type="checkbox" class="opt-salad" value="Onion"> Onion</label><br>
          <label><input type="checkbox" class="opt-salad" value="Lettuce"> Lettuce</label><br>
          <label><input type="checkbox" class="opt-salad" value="Tomato"> Tomato</label><br>
          <label><input type="checkbox" class="opt-salad" value="Cucumber"> Cucumber</label><br>
          <label><input type="checkbox" class="opt-salad" value="Pickles"> Pickles</label>
        </div>
        <div>
          <label style="font-weight: bold; display: block; margin-bottom: 2px;">Sauces:</label>
          <span style="font-size: 11px; color: #e74c3c; font-weight: bold; display: block; margin-bottom: 6px;">(Max 2 sauces)</span>
          <label><input type="checkbox" class="opt-sauce-check" value="Ketchup"> Ketchup</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Mayonnaise"> Mayonnaise</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Garlic Mayo"> Garlic Mayo</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Mint Sauce"> Mint Sauce</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Chilli Sauce"> Chilli Sauce</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="BBQ Sauce"> BBQ Sauce</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Burger Sauce"> Burger Sauce</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Relish"> Relish</label><br>
          <label><input type="checkbox" class="opt-sauce-check" value="Sweet Chilli"> Sweet Chilli</label>
        </div>
      </div>
    `;
  } else {
    fieldsContainer.innerHTML = ``;
  }

  openModal('optionModal');
}

function confirmAddToCart() {
  if (!selectedItemObj) return;

  const selectedSauces = Array.from(document.querySelectorAll('.opt-sauce-check:checked')).map(cb => cb.value);
  if (selectedSauces.length > 2) {
    alert("Please select a maximum of 2 sauces per item.");
    return;
  }

  const notes = document.getElementById('itemSpecialNotes').value.trim();

  if (selectedItemObj.category === 'sauces' || selectedItemObj.category === 'drinks') {
    const qty = parseInt(document.getElementById('optQty').value, 10);
    for (let i = 0; i < qty; i++) {
      cart.push({
        name: selectedItemObj.name,
        size: selectedItemObj.category === 'drinks' ? '330ml' : '2oz Pot',
        salads: [],
        sauce: '',
        notes: notes,
        price: selectedItemObj.price
      });
    }
  } else if (selectedItemObj.category === 'kebabs') {
    const selectedSize = document.querySelector('input[name="kebabSize"]:checked');
    const sizeName = selectedSize ? selectedSize.value : 'Regular';
    const price = selectedSize ? parseFloat(selectedSize.getAttribute('data-price')) : selectedItemObj.price;
    const selectedSalads = Array.from(document.querySelectorAll('.opt-salad:checked')).map(cb => cb.value);
    const sauceText = selectedSauces.length ? selectedSauces.join(', ') : 'No Sauce';

    cart.push({
      name: selectedItemObj.name,
      size: sizeName,
      salads: selectedSalads,
      sauce: sauceText,
      notes: notes,
      price: price
    });
  } else if (selectedItemObj.hasPortions) {
    const selectedPortion = document.querySelector('input[name="portionChoice"]:checked');
    const sizeName = selectedPortion ? selectedPortion.value : 'Small';
    const price = selectedPortion ? parseFloat(selectedPortion.getAttribute('data-price')) : selectedItemObj.price;
    const selectedOther = Array.from(document.querySelectorAll('.opt-other-check:checked')).map(cb => cb.value);
    const sauceText = selectedSauces.length ? selectedSauces.join(', ') : 'No Sauce';

    cart.push({
      name: selectedItemObj.name,
      size: sizeName,
      salads: selectedOther,
      sauce: sauceText,
      notes: notes,
      price: price
    });
  } else if (selectedItemObj.category === 'sides') {
    const hasCheese = document.getElementById('optExtraCheese') && document.getElementById('optExtraCheese').checked;
    const sauceText = selectedSauces.length ? selectedSauces.join(', ') : 'No Sauce';
    
    cart.push({
      name: selectedItemObj.name,
      size: 'Standard',
      salads: hasCheese ? ['Extra Cheese'] : [],
      sauce: sauceText,
      notes: notes,
      price: selectedItemObj.price
    });
  } else if (selectedItemObj.category === 'burgers') {
    const selectedSalads = Array.from(document.querySelectorAll('.opt-salad:checked')).map(cb => cb.value);
    const sauceText = selectedSauces.length ? selectedSauces.join(', ') : 'No Sauce';

    cart.push({
      name: selectedItemObj.name,
      size: 'Standard',
      salads: selectedSalads,
      sauce: sauceText,
      notes: notes,
      price: selectedItemObj.price
    });
  }

  localStorage.setItem('lubos_cart', JSON.stringify(cart));
  updateCartCount();
  closeModals();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem('lubos_cart', JSON.stringify(cart));
  updateCartCount();
  renderCheckoutPage();
}

function renderCheckoutPage() {
  const container = document.getElementById('cartItemsContainer');
  const subtotalEl = document.getElementById('cartSubtotal');
  const totalEl = document.getElementById('cartTotal');

  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = '<p style="text-align: center; color: #777; padding: 20px 0;">Your basket is empty.</p>';
    if (subtotalEl) subtotalEl.innerText = '£0.00';
    if (totalEl) totalEl.innerText = '£0.00';
    return;
  }

  let subtotal = 0;
  container.innerHTML = cart.map((item, index) => {
    subtotal += item.price;
    const saladText = (item.salads && item.salads.length > 0) ? item.salads.join(', ') : 'None';
    const sauceText = item.sauce || 'None';
    const notesHTML = item.notes ? `<div class="item-notes"><i class="fa-solid fa-note-sticky"></i> Note: ${item.notes}</div>` : '';

    return `
      <div class="cart-item-row">
        <div>
          <strong style="color: #333; font-size: 16px;">${item.name} (${item.size || 'Regular'})</strong>
          <div class="item-meta">Options/Extras: ${saladText} | Sauce: ${sauceText}</div>
          ${notesHTML}
          <div style="font-size: 14px; font-weight: bold; color: #333; margin-top: 4px;">£${item.price.toFixed(2)}</div>
        </div>
        <button class="btn-remove" onclick="removeFromCart(${index})">
          <i class="fa-solid fa-trash"></i> Remove
        </button>
      </div>
    `;
  }).join('');

  if (subtotalEl) subtotalEl.innerText = `£${subtotal.toFixed(2)}`;
  if (totalEl) totalEl.innerText = `£${subtotal.toFixed(2)}`;
}

function updateCartCount() {
  const countEl = document.getElementById('cartCount');
  if (countEl) {
    const itemCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);

    if (itemCount === 0) {
      countEl.innerText = '0';
    } else {
      countEl.innerText = `${itemCount} (£${totalPrice.toFixed(2)})`;
    }
  }
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const password = document.getElementById('regPass').value;

  const finishLocalRegister = () => {
    const token = 'verify_' + Math.random().toString(36).substring(2) + Date.now().toString(36);
    const userObj = { name, email, password, token, isVerified: false };
    localStorage.setItem('registered_user_' + email, JSON.stringify(userObj));

    const verifyUrl = window.location.origin + window.location.pathname.substring(0, window.location.pathname.lastIndexOf('/')+1) + 'index.html?verify_token=' + token + '&email=' + encodeURIComponent(email);

    const showVerificationModal = () => {
      const contentContainer = document.getElementById('verifyModalContent');
      if (contentContainer) {
        contentContainer.innerHTML = `
          <span class="close-modal" onclick="closeModals()">&times;</span>
          <i class="fa-solid fa-paper-plane" style="font-size: 40px; color: #e74c3c; margin-bottom: 10px;"></i>
          <h2>Check Your Inbox!</h2>
          <p style="font-size: 13px; color: #555; margin: 10px 0;">We have sent a verification link to <b>${email}</b>.</p>
          
          <div style="background: #f0f0f0; padding: 10px; border-radius: 4px; word-break: break-all; font-size: 11px; margin: 15px 0; text-align: left; border: 1px dashed #bbb;">
            <p style="margin-bottom: 5px; color: #333;"><b>Verification Link:</b></p>
            <a href="${verifyUrl}" style="color: #13638c; font-weight: bold; text-decoration: underline;">${verifyUrl}</a>
          </div>

          <p style="font-size: 12px; color: #777; margin-bottom: 15px;">Click the link in your email (or above) to activate your account.</p>
          <button class="btn-red" onclick="closeModals(); openModal('loginModal');">PROCEED TO LOGIN</button>
        `;
      }
      openModal('verifyModal');
    };

    if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
      emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, { to_name: name, to_email: email, verify_link: verifyUrl })
        .finally(showVerificationModal);
    } else {
      showVerificationModal();
    }
  };

  if (window.firebase && typeof firebase.auth === 'function') {
    firebase.auth().createUserWithEmailAndPassword(email, password)
      .then((cred) => cred.user.updateProfile({ displayName: name }))
      .catch((err) => console.warn('Firebase signup note:', err.message))
      .finally(finishLocalRegister);
  } else {
    finishLocalRegister();
  }
}

function handleLogin(e) {
  e.preventDefault();
  const loginInput = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPass').value;

  const tryLocalLogin = (firebaseErrorMsg) => {
    let stored = JSON.parse(localStorage.getItem('registered_user_' + loginInput));

    if (!stored) {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('registered_user_')) {
          const u = JSON.parse(localStorage.getItem(key));
          if (u && (u.name.toLowerCase() === loginInput.toLowerCase() || u.email.toLowerCase() === loginInput.toLowerCase())) {
            stored = u;
            break;
          }
        }
      }
    }

    if (!stored || stored.password !== password) {
      alert(firebaseErrorMsg || "Invalid credentials! Please check your email/username and password.");
      return;
    }

    if (!stored.isVerified) {
      alert("Please verify your email address before logging in!");
      return;
    }

    currentUser = stored;
    localStorage.setItem('lubos_user', JSON.stringify(currentUser));
    closeModals();
    updateAuthUI();
    alert("Logged in successfully!");
    location.reload();
  };

  if (window.firebase && typeof firebase.auth === 'function' && loginInput.includes('@')) {
    firebase.auth().signInWithEmailAndPassword(loginInput, password)
      .then((cred) => {
        const email = cred.user.email;
        const name = cred.user.displayName || email.split('@')[0];
        currentUser = { name, email, uid: cred.user.uid, isVerified: true };
        localStorage.setItem('lubos_user', JSON.stringify(currentUser));
        closeModals();
        updateAuthUI();
        alert("Logged in successfully!");
        location.reload();
      })
      .catch((err) => tryLocalLogin(err.message));
  } else {
    tryLocalLogin();
  }
}

function handleLogout() {
  const finishLogout = () => {
    localStorage.removeItem('lubos_user');
    currentUser = null;
    updateAuthUI();
    alert("You have logged out successfully.");
    location.reload();
  };

  if (window.firebase && typeof firebase.auth === 'function') {
    firebase.auth().signOut().finally(finishLogout);
  } else {
    finishLogout();
  }
}

function handleAuthClick() {
  if (currentUser) {
    if (confirm("Do you want to log out?")) {
      handleLogout();
    }
  } else {
    openModal('loginModal');
  }
}

function updateAuthUI() {
  const btn = document.getElementById('navLoginBtn');
  const heroContainer = document.getElementById('heroContainer');

  if (currentUser && currentUser.isVerified) {
    if (btn) {
      btn.innerHTML = `<i class="fa-solid fa-right-from-bracket"></i> LOGOUT (${currentUser.name.toUpperCase()})`;
      btn.setAttribute('onclick', 'handleAuthClick(); return false;');
    }
    if (heroContainer) heroContainer.style.display = 'none';
  } else {
    if (btn) {
      btn.innerHTML = `<i class="fa-solid fa-key"></i> LOGIN`;
      btn.setAttribute('onclick', "openModal('loginModal'); return false;");
    }
    if (heroContainer) heroContainer.style.display = 'flex';
  }
}