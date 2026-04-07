// Dashboard de administración para RacoonStream
document.addEventListener('DOMContentLoaded', function() {
  // Elementos del DOM
  const adminToggle = document.getElementById('admin-toggle');
  const adminPanel = document.getElementById('admin-panel');
  const closeAdmin = document.getElementById('close-admin');
  const productGrid = document.getElementById('product-grid');
  const adminSectionsContainer = document.getElementById('admin-sections-container');
  const saveButton = document.getElementById('save-changes');
  const resetButton = document.getElementById('reset-changes');
  const addProductBtn = document.getElementById('add-product');

  let products = [];
  const WHATSAPP_NUMBER = "7822320476";

  const defaultProducts = [
    { id: 1, name: 'Netflix Premium', price: '$15.000', available: true, desc: '4 Pantallas Ultra HD.', img: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?auto=format&fit=crop&w=800&q=80' },
    { id: 2, name: 'Disney+ Anual', price: '$45.000', available: true, desc: 'Acceso total todo el año.', img: 'https://images.unsplash.com/photo-1489599735734-79b4e62b1c2f?auto=format&fit=crop&w=800&q=80' }
  ];

  function loadFromStorage() {
    const stored = localStorage.getItem('racoonstream-data');
    products = stored ? JSON.parse(stored) : defaultProducts;
    renderAll();
  }

  function renderAll() {
    productGrid.innerHTML = products.map(p => `
      <article class="card ${!p.available ? 'unavailable' : ''}" id="product-${p.id}">
        <div style="aspect-ratio: 16/9; overflow:hidden;">
          <img src="${p.img}" alt="${p.name}" loading="lazy" style="object-fit:cover; height:100%;">
        </div>
        <div class="card-body">
          <h2>${p.name}</h2>
          <p>${p.desc}</p>
          <div class="price-row">
            <span class="price">${p.price}</span>
            ${p.available 
              ? `<button class="whatsapp-link" onclick="handlePurchase('${p.name}', '${p.price}')">Comprar ahora</button>`
              : `<span class="sold-out">Sin Stock</span>`
            }
          </div>
        </div>
      </article>
    `).join('');

    adminSectionsContainer.innerHTML = products.map(p => `
      <div class="admin-section">
        <input type="text" onchange="updateProductData(${p.id}, 'name', this.value)" value="${p.name}" placeholder="Nombre">
        <input type="text" onchange="updateProductData(${p.id}, 'price', this.value)" value="${p.price}" placeholder="Precio">
        <input type="text" onchange="updateProductData(${p.id}, 'desc', this.value)" value="${p.desc}" placeholder="Descripción corta">
        <label style="font-size: 0.85rem; color: var(--muted); cursor: pointer;"><input type="checkbox" onchange="updateProductData(${p.id}, 'available', this.checked)" ${p.available ? 'checked' : ''}> Producto disponible en catálogo</label>
        <button class="delete-btn" onclick="deleteProduct(${p.id})">Eliminar</button>
      </div>
    `).join('');
  }

  window.handlePurchase = function(name, price) {
    const ref = Math.floor(Math.random() * 90000) + 10000;
    const msg = `¡Hola! 👋 Quiero comprar: *${name}* (${price}).\n\nReferencia: #${ref}\n\nAdjuntaré el comprobante de transferencia a continuación.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  window.updateProductData = function(id, field, value) {
    const index = products.findIndex(p => p.id === id);
    if (index !== -1) products[index][field] = value;
  };

  window.deleteProduct = function(id) {
    if (confirm('¿Seguro que deseas eliminar este producto?')) {
      products = products.filter(p => p.id !== id);
      renderAll();
    }
  };

  saveButton.addEventListener('click', () => {
    localStorage.setItem('racoonstream-data', JSON.stringify(products));
    renderAll();
    alert('✅ Cambios guardados en este navegador.');
  });

  addProductBtn.addEventListener('click', () => {
    const name = document.getElementById('new-name');
    const price = document.getElementById('new-price');
    const desc = document.getElementById('new-desc');
    const img = document.getElementById('new-img');
    
    if(name.value && price.value) {
      products.push({
        id: Date.now(),
        name: name.value,
        price: price.value,
        desc: desc.value || 'Sin descripción',
        img: img.value || 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=800',
        available: true
      });
      renderAll();
      [name, price, desc, img].forEach(i => i.value = '');
    }
  });

  resetButton.addEventListener('click', () => {
    if (confirm('Esto borrará todos tus cambios. ¿Continuar?')) {
      localStorage.clear();
      location.reload();
    }
  });

  adminToggle.addEventListener('click', () => {
    const pass = prompt("Introduce la contraseña de admin:");
    if(pass === "admin123") adminPanel.style.display = 'block';
    else alert("Contraseña incorrecta");
  });
  
  closeAdmin.addEventListener('click', () => adminPanel.style.display = 'none');
  
  loadFromStorage();
});
window.copyToClipboard = function(text) {
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.querySelector('.copy-btn');
    const originalText = btn.textContent;
    btn.textContent = '¡Copiado!';
    setTimeout(() => btn.textContent = originalText, 2000);
  });
};