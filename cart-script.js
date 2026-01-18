const cart = [
  {
    id: 1,
    title: "glossy loafer ",
    variant: "Color: Black",
    price: 250.99,
    quantity: 1,
    image: "IMG-20251122-ay shoe....16.jpg"
  },
  {
    id: 2,
    title: "chelesea boot",
    variant: "Color: Pink",
    price: 200.50,
    quantity: 2,
    image: "IMG-20251122-ayshoe....1.jpg"
  },
  {
    id: 3,
    title: "oran sandal",
    variant: "Size: 10 inch",
    price: 290.99,
    quantity: 1,
    image: "IMG-2025112-ay shoe....4.jpg"
  }
];

const cartItemsContainer = document.getElementById('cartItems');
const selectAllCheckbox = document.getElementById('selectAll');
const deleteSelectedBtn = document.getElementById('deleteSelected');
const itemCountEl = document.getElementById('itemCount');
const subtotalEl = document.getElementById('subtotal');
const totalEl = document.getElementById('total');
const checkoutTotalEl = document.getElementById('checkoutTotal');
const headerCountEl = document.getElementById('headerCount');

function renderCart() {
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-cart">
        <i class="fas fa-shopping-cart"></i>
        <p>Your cart is empty</p>
      </div>`;
    updateSummary();
    headerCountEl.textContent = '0';
    return;
  }

  // Update header count
  headerCountEl.textContent = cart.length;

  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="item-main">
        <input type="checkbox" class="item-checkbox" data-id="${item.id}" checked>
        <img src="${item.image}" alt="${item.title}" class="item-image">
        <div class="item-details">
          <div class="item-title">${item.title}</div>
          <div class="item-variant">${item.variant}</div>
          <div class="price-quantity">
            <div class="price">$${item.price.toFixed(2)}</div>
            <div class="quantity-controls">
              <button class="qty-btn minus" data-id="${item.id}">−</button>
              <input type="text" class="qty-input" value="${item.quantity}" readonly>
              <button class="qty-btn plus" data-id="${item.id}">+</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  attachEventListeners();
  updateSummary();
}

function attachEventListeners() {
  // Quantity buttons (+ / −)
  document.querySelectorAll('.qty-btn').forEach(btn => {
    btn.onclick = function () {
      const id = parseInt(this.dataset.id);
      const item = cart.find(p => p.id === id);

      if (this.classList.contains('plus')) {
        item.quantity++;
      } else if (item.quantity > 1) {
        item.quantity--;
      }
      renderCart(); // Re-render to update everything
    };
  });

  // Individual item checkboxes
  document.querySelectorAll('.item-checkbox').forEach(cb => {
    cb.onchange = () => {
      updateSummary();
      checkSelectAllState();
    };
  });

  // Select All checkbox
  selectAllCheckbox.onchange = () => {
    document.querySelectorAll('.item-checkbox').forEach(cb => {
      cb.checked = selectAllCheckbox.checked;
    });
    updateSummary();
  };

  // Delete selected items
  deleteSelectedBtn.onclick = () => {
    const checkedIds = Array.from(document.querySelectorAll('.item-checkbox:checked'))
      .map(cb => parseInt(cb.dataset.id));

    checkedIds.forEach(id => {
      const index = cart.findIndex(item => item.id === id);
      if (index !== -1) {
        cart.splice(index, 1);
      }
    });

    renderCart(); // Refresh UI + header count
  };
}

function checkSelectAllState() {
  const allChecked = Array.from(document.querySelectorAll('.item-checkbox'))
    .every(cb => cb.checked);
  selectAllCheckbox.checked = allChecked;
}

function updateSummary() {
  const checkedItems = Array.from(document.querySelectorAll('.item-checkbox:checked'))
    .map(cb => {
      const id = parseInt(cb.dataset.id);
      return cart.find(item => item.id === id);
    })
    .filter(Boolean);

  const count = checkedItems.length;
  const subtotal = checkedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  itemCountEl.textContent = count;
 0 ? count : '0';
  subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  totalEl.textContent = `$${subtotal.toFixed(2)}`;
  checkoutTotalEl.textContent = `$${subtotal.toFixed(2)}`;
}

// Coupon button (demo)
document.getElementById('applyCoupon')?.addEventListener('click', () => {
  alert('Coupon applied! (This is just a demo)');
});

// Start the app
renderCart();