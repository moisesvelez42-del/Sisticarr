/**
 * script.js - SistiCarr S.A.S
 * Lógica global: carrito de compras, lista de deseos, sidebar, búsqueda.
 */

/* =========================================================
   ACTUALIZACIÓN DE UI - Sincronización con Base de Datos
   ========================================================= */

async function updateCartUI() {
  try {
    const res = await apiCall('get_cart');
    const items = res.items || [];
    const total = items.reduce((sum, item) => sum + parseInt(item.cantidad || 0), 0);
    const el = document.getElementById('cartcheck');
    if (el) el.textContent = `Carrito de compras(${total})`;
    const badge = document.getElementById('cart-badge');
    if (badge) {
      badge.textContent = total;
      badge.style.display = total > 0 ? 'inline-flex' : 'none';
    }
  } catch (e) { console.error("Error UI Carrito:", e); }
}

async function updateWishUI() {
  try {
    const res = await apiCall('get_wishlist');
    const items = res.items || [];
    const el = document.getElementById('wish');
    if (el) el.textContent = `Lista de deseos (${items.length})`;
    const badge = document.getElementById('wish-badge');
    if (badge) {
      badge.textContent = items.length;
      badge.style.display = items.length > 0 ? 'inline-flex' : 'none';
    }
  } catch (e) { console.error("Error UI Wishlist:", e); }
}

/* =========================================================
   NOTIFICACIÓN TOAST
   ========================================================= */

function showNotification(message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.style.cssText = `
      position: fixed; top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      z-index: 10000; display: flex; flex-direction: column; gap: 12px;
      pointer-events: none;
    `;
    document.body.appendChild(container);
  }

  const icons = {
    success: '🎉',
    info: 'ℹ️',
    warning: '⚠️',
    error: '❌'
  };

  const colors = {
    success: 'linear-gradient(135deg, #27ae60, #2ecc71)',
    info: 'linear-gradient(135deg, #2980b9, #3498db)',
    warning: 'linear-gradient(135deg, #f39c12, #f1c40f)',
    error: 'linear-gradient(135deg, #e63946, #ff4d6d)'
  };

  const toast = document.createElement('div');
    toast.style.cssText = `
    background: ${colors[type] || colors.success};
    color: white; padding: 22px 40px;
    border-radius: 16px; font-size: 18px; font-weight: 700;
    box-shadow: 0 15px 50px rgba(0,0,0,0.4);
    animation: scaleIn 0.4s cubic-bezier(0.18, 0.89, 0.32, 1.28) forwards;
    max-width: 500px; cursor: pointer;
    display: flex; align-items: center; gap: 20px;
    pointer-events: auto;
    border: 1px solid rgba(255,255,255,0.3);
    text-align: center;
    backdrop-filter: blur(10px);
  `;
  
  toast.innerHTML = `
    <span style="font-size: 32px;">${icons[type] || icons.success}</span>
    <span style="line-height: 1.5;">${message}</span>
  `;
  container.appendChild(toast);

  if (!document.getElementById('toast-style')) {
    const style = document.createElement('style');
    style.id = 'toast-style';
    style.textContent = `
      @keyframes scaleIn {
        from { transform: scale(0.7); opacity: 0; }
        to { transform: scale(1); opacity: 1; }
      }
      @keyframes scaleOut {
        from { transform: scale(1); opacity: 1; }
        to { transform: scale(0.7); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  // Cerrar al hacer click
  toast.onclick = () => {
    toast.style.animation = 'scaleOut 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  };

  // Auto-remover después de 2 segundos
  setTimeout(() => {
    if (toast.parentElement) {
        toast.style.animation = 'scaleOut 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }
  }, 2000);
}

/**
 * Muestra un cuadro de confirmación estético y centrado.
 * Retorna una Promesa que se resuelve a true (Aceptar) o false (Cancelar).
 */
function showConfirm(message) {
  return new Promise((resolve) => {
    const backdrop = document.createElement('div');
    backdrop.style.cssText = `
      position: fixed; top: 0; left: 0; width: 100%; height: 100%;
      background: rgba(0,0,0,0.6); backdrop-filter: blur(8px);
      z-index: 20000; display: flex; align-items: center; justify-content: center;
      opacity: 0; transition: opacity 0.3s ease;
    `;

    const modal = document.createElement('div');
    modal.style.cssText = `
      background: white; width: 90%; max-width: 400px;
      padding: 30px; border-radius: 20px; box-shadow: 0 20px 60px rgba(0,0,0,0.5);
      text-align: center; transform: scale(0.8); transition: transform 0.3s cubic-bezier(0.18, 0.89, 0.32, 1.28);
    `;

    modal.innerHTML = `
      <div style="font-size: 50px; margin-bottom: 15px;">❓</div>
      <h3 style="margin-bottom: 20px; color: #0f2a4a; font-size: 1.3rem; line-height: 1.4;">${message}</h3>
      <div style="display: flex; gap: 15px; justify-content: center;">
        <button id="conf-cancel" style="flex: 1; padding: 12px; border: 2px solid #ddd; background: white; color: #666; border-radius: 12px; font-weight: 700; cursor: pointer; transition: all 0.2s;">Cancelar</button>
        <button id="conf-ok" style="flex: 1; padding: 12px; border: none; background: linear-gradient(135deg, #1a3d6b, #2980b9); color: white; border-radius: 12px; font-weight: 700; cursor: pointer; transition: all 0.2s;">Aceptar</button>
      </div>
    `;

    backdrop.appendChild(modal);
    document.body.appendChild(backdrop);

    // Animación de entrada
    requestAnimationFrame(() => {
      backdrop.style.opacity = '1';
      modal.style.transform = 'scale(1)';
    });

    const close = (result) => {
      backdrop.style.opacity = '0';
      modal.style.transform = 'scale(0.8)';
      setTimeout(() => {
        backdrop.remove();
        resolve(result);
      }, 300);
    };

    backdrop.querySelector('#conf-cancel').onclick = () => close(false);
    backdrop.querySelector('#conf-ok').onclick = () => close(true);
    
    // Hover effects para botones
    const btnOk = backdrop.querySelector('#conf-ok');
    const btnCan = backdrop.querySelector('#conf-cancel');
    btnOk.onmouseover = () => btnOk.style.filter = 'brightness(1.1)';
    btnOk.onmouseout = () => btnOk.style.filter = 'none';
    btnCan.onmouseover = () => { btnCan.style.background = '#f8f9fa'; btnCan.style.borderColor = '#ccc'; };
    btnCan.onmouseout = () => { btnCan.style.background = 'white'; btnCan.style.borderColor = '#ddd'; };
  });
}

/* =========================================================
   SIDEBAR (menú "Todo")
   ========================================================= */

function initSidebar() {
  const menuToggle = document.getElementById('menu-toggle');
  const sidebar = document.getElementById('sidebar');
  const closeBtn = document.getElementById('close-btn');
  const overlay = document.getElementById('sidebar-overlay');

  if (!menuToggle || !sidebar) return;

  menuToggle.addEventListener('click', (e) => {
    e.preventDefault();
    sidebar.classList.add('active');
    if (overlay) overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  const closeSidebar = () => {
    sidebar.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
  if (overlay) overlay.addEventListener('click', closeSidebar);
}

/* =========================================================
   BÚSQUEDA
   ========================================================= */

function initSearch() {
  const searchInput = document.querySelector('.search-container input');
  const searchBtn   = document.querySelector('.search-container button');
  if (!searchInput || !searchBtn) return;

  const doSearch = () => {
    const query = searchInput.value.trim();
    if (query.length > 1) {
      const isPages = window.location.pathname.includes('/pages/');
      const targetUrl = isPages ? `todo.html?buscar=${encodeURIComponent(query)}` : `pages/todo.html?buscar=${encodeURIComponent(query)}`;
      window.location.href = targetUrl;
    }
  };

  searchBtn.addEventListener('click', doSearch);
  searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') doSearch();
  });
}

/* =========================================================
   NAVEGACIÓN ACTIVA
   ========================================================= */

function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navegacion a').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href !== '#' && currentPage === href) {
      link.classList.add('nav-active');
    }
  });
}

/* =========================================================
   INICIALIZACIÓN GLOBAL
   ========================================================= */

/* =========================================================
   INICIALIZACIÓN GLOBAL
   ========================================================= */

document.addEventListener('DOMContentLoaded', async () => {
  // 1. Sincronización básica de UI
  updateCartUI();
  updateWishUI();
  
  // 2. Componentes comunes
  initSidebar();
  initSearch();
  setActiveNavLink();
  initButtonPropagation();

  // 3. Verificación de sesión (PHP + Cache)
  const sessionRes = await apiCall('check_session');
  const cachedNombre = sessionStorage.getItem('sc_nombre');
  
  if (sessionRes.exito) {
      sessionStorage.setItem('sc_nombre', sessionRes.nombre);
      activarUILogueado(sessionRes.nombre);
  } else if (cachedNombre) {
      document.querySelectorAll('.account-btn span').forEach(btn => btn.textContent = `Hola, ${cachedNombre}`);
  }

  // 4. Inicialización por página
  if (document.getElementById('wish-grid')) {
      setTimeout(renderWishlist, 200);
  }
  if (document.getElementById('cart-items-list')) {
      setTimeout(renderCarrito, 200);
  }
  if (document.getElementById('config-sidebar')) {
      initConfiguracion();
  }

  // 5. Vincular formularios si existen
  const regForm = document.getElementById('crearCuenta');
  if (regForm) regForm.addEventListener('submit', function(e) {
      e.preventDefault();
      handleRegister(this);
  });

  const loginForm = document.getElementById('loginForm');
  if (loginForm) loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      handleLogin(this);
  });
});

/* =========================================================
   CORRECCIÓN DE PROPAGACIÓN
   Los botones .btn-cart / .btn-add-wish dentro de <a class="prod-card">
   causaban navegación al ser clicados (el clic burbujea al <a> padre).
   Solución: escuchar en cada <a> y si el target fue un botón de acción,
   prevenir la navegación (preventDefault en el <a>, no en el botón).
   ========================================================= */

function initButtonPropagation() {
  // Selector de todos los contenedores que son <a> y contienen botones de acción
  document.querySelectorAll('a.prod-card, a.wish-card, a[href]').forEach(link => {
    link.addEventListener('click', function(e) {
      // Si el clic vino de un botón de acción dentro del enlace, cancelar navegación
      if (e.target.closest('.btn-cart, .btn-add-wish, .btn-add-cart')) {
        e.preventDefault();
      }
    });
  });
}



// --- NÚCLEO DE API INTEGRADO ---
function getBackendUrl() {
    // Si estamos en localhost, puede que haya una carpeta base
    const isPages = window.location.pathname.includes('/pages/');
    return isPages ? '../backend/router.php' : 'backend/router.php';
}

async function apiCall(action, dataObj = {}) {
    const formData = new FormData();
    formData.append('action', action);
    for (const key in dataObj) {
        formData.append(key, dataObj[key]);
    }
    // Fallback: pass userId from sessionStorage if session may be lost on navigation
    const storedUid = sessionStorage.getItem('sc_uid');
    if (storedUid) formData.append('_uid_fallback', storedUid);
    try {
        const response = await fetch(getBackendUrl(), { method: 'POST', body: formData, credentials: 'include' });
        return await response.json();
    } catch (e) {
        console.error(e);
        return { exito: false, mensaje: "Error de conexión" };
    }
}

// Interceptar "Agregar a carrito" y reemplazar funcionalidad estática
window.addToCart = async function(productoIdOrObj) {
    let pid = (typeof productoIdOrObj === 'object') ? productoIdOrObj.id : productoIdOrObj;
    const res = await apiCall('add_cart', { producto_id: pid, cantidad: 1 });
    if (res.exito) {
        showNotification(res.mensaje);
    } else {
        showNotification(res.mensaje);
        if (res.mensaje.includes("iniciar sesión")) window.location.href = window.location.pathname.includes('/pages/') ? '../index.html#login' : 'index.html#login';
    }
};

window.addToWishlist = async function(productoId) {
    const res = await apiCall('add_wishlist', { producto_id: productoId });
    if (res.exito) {
        showNotification(res.mensaje);
    } else {
        showNotification(res.mensaje);
    }
};

window.handleRegister = async function(formEl) {
    const fd = new FormData(formEl);
    fd.append('action', 'register');
    const res = await fetch(getBackendUrl(), { method: 'POST', body: fd, credentials: 'include' }).then(r=>r.json());
    if (res.exito) {
        if (res.usuario && res.usuario.id) {
            sessionStorage.setItem('sc_uid', res.usuario.id);
            sessionStorage.setItem('sc_nombre', res.usuario.primer_nombre || 'Cliente');
            sessionStorage.setItem('sc_email', res.usuario.correo || '');
            activarUILogueado(res.usuario.primer_nombre || 'Cliente');
            showNotification('¡Cuenta creada y sesión iniciada! Bienvenido, ' + (res.usuario.primer_nombre || 'Cliente') + '.');
        } else {
            showNotification('Cuenta creada. Ahora inicia sesión.');
        }
    } else {
        showNotification(res.mensaje);
    }
};

// Helpers para actualizar la UI de sesión (usados por login y check_session)
function activarUILogueado(nombre) {
    // Actualizar botón de cuenta
    document.querySelectorAll('.account-btn span').forEach(btn => btn.textContent = `Hola, ${nombre}`);
    // Ocultar formularios de login/registro
    const sectLogin = document.getElementById('login');
    const sectCrear = document.getElementById('crear');
    if (sectLogin) sectLogin.style.display = 'none';
    if (sectCrear) sectCrear.style.display = 'none';
    const btnLogout = document.getElementById('btnLogoutFront');
    if (btnLogout) btnLogout.addEventListener('click', async () => {
        await apiCall('logout');
        sessionStorage.removeItem('sc_uid');
        sessionStorage.removeItem('sc_nombre');
        window.location.reload();
    });
}

// Función global para iniciar sesión y actualizar UI sin recargar
window.handleLogin = async function(formEl) {
    const fd = new FormData(formEl);
    fd.append('action', 'login');
    const res = await fetch(getBackendUrl(), { method: 'POST', body: fd, credentials: 'include' }).then(r=>r.json());
    if (res.exito) {
        // Guardar userId en sessionStorage para que persista entre páginas
        if (res.usuario && res.usuario.id) {
            sessionStorage.setItem('sc_uid', res.usuario.id);
            sessionStorage.setItem('sc_nombre', res.usuario.primer_nombre || res.nombre || 'Cliente');
            sessionStorage.setItem('sc_email', res.usuario.correo || '');
        } else if (res.nombre) {
            sessionStorage.setItem('sc_nombre', res.nombre);
        }
        // Actualizar la UI directamente — SIN recargar la página
        activarUILogueado(res.nombre || sessionStorage.getItem('sc_nombre') || 'Cliente');
        showNotification('¡Sesión iniciada! Bienvenido, ' + (res.nombre || 'Cliente') + '.');
    } else {
        showNotification(res.mensaje);
    }
};

/* =========================================================
   CARRITO DE COMPRAS — Lógica de la página carrito.html
   ========================================================= */

const CATEGORIA_EMOJI = {
    'Carros Nuevos': '🚗',
    'Carros Usados': '🚙',
    'Pinturas':      '🎨',
    'Repuestos':     '🔧',
    'Ofertas':       '🏷️'
};

function fmtP(n) { return '$' + parseInt(n).toLocaleString('es-CO'); }

let descuentoCupon = 0;

async function renderCarrito() {
    const res = await apiCall('get_cart');
    if (!res.exito && res.mensaje && res.mensaje.includes('sesión')) {
        const list = document.getElementById('cart-items-list');
        const cartWrap = document.querySelector('.cart-page-wrap');
        if (list) list.innerHTML = `<div class="cart-empty-wrapper"><div class="cart-empty"><h3>Debes iniciar sesión para ver tu carrito</h3><a href="../index.html#login" class="btn-continue-shopping">Inicia Sesión</a></div></div>`;
        if (cartWrap) cartWrap.classList.add('is-empty');
        return;
    }
    const cart = res.items || [];

    const list      = document.getElementById('cart-items-list');
    const summary   = document.getElementById('cart-summary-panel');
    const footer    = document.getElementById('cart-footer');
    const countTitle = document.getElementById('cart-count-title');
    const badge     = document.getElementById('cartcheck');
    const cartWrap  = document.querySelector('.cart-page-wrap');

    if (!list) return; // No estamos en carrito.html

    const totalItems = cart.reduce((s, i) => s + parseInt(i.cantidad || 1), 0);
    if (countTitle) countTitle.textContent = totalItems;
    if (badge) badge.textContent = `Carrito(${totalItems})`;

    if (cart.length === 0) {
        list.innerHTML = `<div class="cart-empty-wrapper"><div class="cart-empty"><div class="empty-icon">🛒</div><h3>Tu carrito está vacío</h3><p>Explora nuestro catálogo.</p><a href="todo.html" class="btn-continue-shopping">🛍️ Ir al Catálogo</a></div></div>`;
        if (summary) summary.style.display = 'none';
        if (footer)  footer.style.display  = 'none';
        if (cartWrap) cartWrap.classList.add('is-empty');
        return;
    }

    if (summary) summary.style.display = 'block';
    if (footer)  footer.style.display  = 'flex';
    if (cartWrap) cartWrap.classList.remove('is-empty');

    list.innerHTML = cart.map(item => {
        const subtotal = parseInt(item.precio || 0) * parseInt(item.cantidad || 1);
        const imgSrc   = item.imagen ? `../${item.imagen}` : '';
        return `
        <div class="cart-item" id="ci-${item.id}">
            <div class="cart-item-image">${imgSrc ? `<img src="${imgSrc}" alt="${item.nombre}" onerror="this.parentElement.innerHTML='📦'">` : '📦'}</div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.nombre}</div>
                <div class="cart-item-cat">${item.categoria || ''}</div>
                <div class="cart-item-controls">
                    <div class="qty-box">
                        <button class="qty-btn" onclick="cambiarCantidad('${item.id}', ${item.cantidad}, -1)">−</button>
                        <span class="qty-val">${item.cantidad}</span>
                        <button class="qty-btn" onclick="cambiarCantidad('${item.id}', ${item.cantidad}, 1)">+</button>
                    </div>
                    <span class="item-subtotal">${fmtP(subtotal)}</span>
                </div>
            </div>
            <div class="cart-item-right">
                <div class="cart-item-price">${fmtP(item.precio)}<br><span style="font-size:.72rem;color:#888;">por unidad</span></div>
                <button class="btn-remove-item" onclick="eliminarItem('${item.id}')">🗑️ Quitar</button>
            </div>
        </div>`;
    }).join('');

    actualizarResumen(cart);
}

function actualizarResumen(cart) {
    const qty      = cart.reduce((s, i) => s + parseInt(i.cantidad || 1), 0);
    const subtotal = cart.reduce((s, i) => s + parseInt(i.precio || 0) * parseInt(i.cantidad || 1), 0);
    const iva      = Math.round(subtotal * 0.19);
    const total    = subtotal + iva - descuentoCupon;

    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set('sum-qty',      qty);
    set('sum-subtotal', fmtP(subtotal));
    set('sum-desc',     descuentoCupon > 0 ? `- ${fmtP(descuentoCupon)}` : '$0');
    set('sum-iva',      fmtP(iva));
    set('sum-total',    fmtP(Math.max(total, 0)));
    window.cartTotalFinal = Math.max(total, 0);
}

window.cambiarCantidad = async function(id, current, delta) {
    const newCant = Math.max(1, parseInt(current) + delta);
    await apiCall('update_cart', { producto_id: id, cantidad: newCant });
    renderCarrito();
};

window.eliminarItem = async function(id) {
    await apiCall('remove_cart', { producto_id: id });
    renderCarrito();
};

window.limpiarCarrito = async function() {
    if (!await showConfirm('¿Seguro que deseas vaciar todo el carrito?')) return;
    await apiCall('clear_cart');
    renderCarrito();
};

window.aplicarCupon = function() {
    const CUPONES = { 'SISTI10': 0.10, 'SISTI20': 0.20, 'BIENVENIDO': 0.05 };
    const code = (document.getElementById('coupon-input')?.value || '').toUpperCase().trim();
    if (CUPONES[code]) {
        showNotification(`Cupón ${code} aplicado ✅`, 'success');
        // Se recalcula en próxima llamada a actualizarResumen
    } else if (code) {
        showNotification(`Cupón "${code}" no válido`, 'error');
    }
};

let checkoutData = { direccion_id: null, metodo_id: null, total: 0 };

window.mostrarModalCheckout = function() {
    const sumTotalEl = document.getElementById('sum-total');
    if (!sumTotalEl) return;
    const totalText = sumTotalEl.innerText;
    document.getElementById('checkout-total-str').innerText = totalText;
    checkoutData.total = window.cartTotalFinal || parseFloat(totalText.replace(/[^0-9.-]+/g, ''));
    checkoutData.direccion_id = null;
    checkoutData.metodo_id = null;
    
    document.getElementById('btn-continuar-pago').disabled = true;
    document.getElementById('btn-finalizar-compra').disabled = true;
    
    document.getElementById('modal-checkout').classList.add('active');
    mostrarPasoCheckout(1);
};

window.cerrarModalCheckout = function() {
    const m = document.getElementById('modal-checkout');
    if (m) m.classList.remove('active');
};

window.mostrarPasoCheckout = async function(paso) {
    document.querySelectorAll('.checkout-step').forEach(el => el.style.display = 'none');
    const target = document.getElementById('checkout-step-' + paso);
    if (target) target.style.display = 'block';
    
    if(paso === 2) await cargarDireccionesCheckout();
    if(paso === 3) await cargarMetodosPagoCheckout();
};

window.cargarDireccionesCheckout = async function() {
    const res = await apiCall('get_direcciones_usuario');
    const list = document.getElementById('checkout-direcciones-list');
    if (!res.exito || !res.direcciones || res.direcciones.length === 0) {
        list.innerHTML = `<p>No tienes direcciones guardadas. <a href="configuracion.html" style="color:#1a3d6b; font-weight:bold; text-decoration:underline;">Ve a Configuración para agregar una</a>.</p>`;
        return;
    }
    list.innerHTML = res.direcciones.map(d => `
        <div class="checkout-list-item ${checkoutData.direccion_id == d.id ? 'selected' : ''}" onclick="seleccionarDireccionCheckout(${d.id}, this)">
            <label style="cursor:pointer; display:flex; align-items:center; width:100%; margin:0;">
                <input type="radio" name="chk_dir" value="${d.id}" ${checkoutData.direccion_id == d.id ? 'checked' : ''} onclick="event.stopPropagation(); seleccionarDireccionCheckout(${d.id}, this.parentNode.parentNode);">
                <div>
                    <strong>${d.titulo}</strong><br>
                    <small style="color:#666;">${d.calle}, ${d.ciudad} - ${d.departamento}</small>
                </div>
            </label>
        </div>
    `).join('');
};

window.seleccionarDireccionCheckout = function(id, el) {
    checkoutData.direccion_id = id;
    document.querySelectorAll('#checkout-direcciones-list .checkout-list-item').forEach(i => i.classList.remove('selected'));
    if(el) el.classList.add('selected');
    const radio = el.querySelector('input[type="radio"]');
    if(radio) radio.checked = true;
    document.getElementById('btn-continuar-pago').disabled = false;
};

window.cargarMetodosPagoCheckout = async function() {
    const res = await apiCall('get_metodos_pago_usuario');
    const list = document.getElementById('checkout-metodos-list');
    if (!res.exito || !res.metodos || res.metodos.length === 0) {
        list.innerHTML = `<p>No tienes métodos de pago. <a href="configuracion.html" style="color:#1a3d6b; font-weight:bold; text-decoration:underline;">Ve a Configuración para agregar uno</a>.</p>`;
        return;
    }
    list.innerHTML = res.metodos.map(m => `
        <div class="checkout-list-item ${checkoutData.metodo_id == m.id ? 'selected' : ''}" onclick="seleccionarMetodoCheckout(${m.id}, this)">
            <label style="cursor:pointer; display:flex; align-items:center; width:100%; margin:0;">
                <input type="radio" name="chk_metodo" value="${m.id}" ${checkoutData.metodo_id == m.id ? 'checked' : ''} onclick="event.stopPropagation(); seleccionarMetodoCheckout(${m.id}, this.parentNode.parentNode);">
                <div style="flex:1;">
                    <strong>${m.titulo}</strong><br>
                    <small style="color:#666;">${m.numero_enmascarado}</small>
                </div>
                <div style="font-size:1.5rem; margin-left:10px;">${m.tipo === 'cuenta_bancaria' ? '🏦' : '💳'}</div>
            </label>
        </div>
    `).join('');
};

window.seleccionarMetodoCheckout = function(id, el) {
    checkoutData.metodo_id = id;
    document.querySelectorAll('#checkout-metodos-list .checkout-list-item').forEach(i => i.classList.remove('selected'));
    if(el) el.classList.add('selected');
    const radio = el.querySelector('input[type="radio"]');
    if(radio) radio.checked = true;
    document.getElementById('btn-finalizar-compra').disabled = false;
};

window.finalizarCompra = async function() {
    mostrarPasoCheckout(4);
    document.getElementById('checkout-loading').style.display = 'block';
    document.getElementById('checkout-success').style.display = 'none';

    try {
        const res = await apiCall('procesar_checkout', {
            direccion_id: checkoutData.direccion_id,
            metodo_pago_id: checkoutData.metodo_id,
            total: checkoutData.total
        });

        document.getElementById('checkout-loading').style.display = 'none';
        if(res.exito) {
            document.getElementById('checkout-success').style.display = 'block';
            document.getElementById('numero-pedido-exito').innerText = res.numero_pedido || ('#' + res.orden_id);
            setTimeout(renderCarrito, 200); 
        } else {
            showNotification("Error procesando pago: " + res.mensaje);
            cerrarModalCheckout();
        }
    } catch (error) {
        document.getElementById('checkout-loading').style.display = 'none';
        showNotification("Ocurrió un error inesperado durante el pago.");
        cerrarModalCheckout();
    }
};

// Inicializar el carrito sólo en carrito.html
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('cart-items-list')) {
        setTimeout(renderCarrito, 200);
    }
    if (document.getElementById('wish-grid')) {
        setTimeout(renderWishlist, 200);
    }
});

async function renderWishlist() {
    const res = await apiCall('get_wishlist');
    if (!res.exito && res.mensaje && res.mensaje.includes('sesión')) {
        const grid = document.getElementById('wish-grid');
        if (grid) grid.innerHTML = `<div class="wish-empty-wrapper"><div class="wish-empty"><div class="empty-icon">🔒</div><h3>Debes iniciar sesión para ver tu lista de deseos</h3><a href="../index.html#login" class="btn-continue-shopping">Inicia Sesión</a></div></div>`;
        return;
    }
    const items = res.items || [];
    const grid = document.getElementById('wish-grid');
    const toolbar = document.getElementById('wish-toolbar');
    const banner = document.getElementById('wish-discover-banner');
    const countSpan = document.getElementById('wish-count-title');

    if (countSpan) countSpan.textContent = items.length;
    if (banner) banner.style.display = items.length > 0 ? 'none' : 'flex';

    if (items.length === 0) {
        if (grid) grid.innerHTML = `<div class="wish-empty-wrapper"><div class="wish-empty"><div class="empty-icon">❤️</div><h3>Tu lista de deseos está vacía</h3><p>Explora nuestro catálogo y guarda los productos que te gusten.</p><a href="todo.html" class="btn-continue-shopping">🛍️ Explorar Catálogo</a></div></div>`;
        if (toolbar) toolbar.style.display = 'none';
        return;
    }

    if (toolbar) toolbar.style.display = 'flex';

    if (grid) {
        grid.innerHTML = items.map(item => {
            const imgSrc = item.imagen ? `../${item.imagen}` : '';
            const fecha = item.fecha_agregado ? new Date(item.fecha_agregado).toLocaleDateString('es-CO') : '';
            return `
            <div class="wish-card">
                <button class="btn-wish-remove" onclick="eliminarDeWishlist('${item.id}')">×</button>
                <a href="detalle.html?id=${item.id}" class="wish-card-link">
                    <div class="wish-card-img">${imgSrc ? `<img src="${imgSrc}" alt="${item.nombre}" onerror="this.parentElement.innerHTML='🚗'">` : '🚗'}</div>
                    <div class="wish-card-body">
                        <div class="wish-card-cat">${item.categoria || 'General'}</div>
                        <div class="wish-card-name">${item.nombre}</div>
                        <div class="wish-card-price">${fmtP(item.precio)}</div>
                        ${fecha ? `<div class="wish-card-date">Guardado: ${fecha}</div>` : ''}
                    </div>
                </a>
                <div class="wish-card-footer">
                    <button class="btn-wish-to-cart" onclick="agregarWishlistAlCarrito('${item.id}')">🛒 Agregar al Carrito</button>
                    <a href="detalle.html?id=${item.id}" class="btn-wish-detail">Ver Detalle</a>
                </div>
            </div>`;
        }).join('');
    }
}

async function eliminarDeWishlist(productoId) {
    const res = await apiCall('remove_wishlist', { producto_id: productoId });
    showNotification(res.mensaje);
    renderWishlist();
}

async function agregarWishlistAlCarrito(productoId) {
    const res = await apiCall('add_cart', { producto_id: productoId, cantidad: 1 });
    if (res.exito) {
        await apiCall('remove_wishlist', { producto_id: productoId });
        showNotification('Producto agregado al carrito y eliminado de la lista de deseos.');
        renderWishlist();
    } else {
        showNotification(res.mensaje);
    }
}

async function vaciarLista() {
    if (!await showConfirm('¿Vaciar toda la lista de deseos?')) return;
    const res = await apiCall('clear_wishlist');
    showNotification(res.mensaje);
    renderWishlist();
}

async function agregarTodosAlCarrito() {
    const res = await apiCall('get_wishlist');
    const items = res.items || [];
    for (const item of items) {
        await apiCall('add_cart', { producto_id: item.id, cantidad: 1 });
    }
    showNotification('Todos los productos fueron agregados al carrito');
    window.location.href = 'carrito.html';
}

window.logout = async function() {
    if (!await showConfirm('¿Estás seguro que deseas cerrar sesión?')) return;
    sessionStorage.removeItem('sc_uid');
    sessionStorage.removeItem('sc_nombre');
    await apiCall('logout');
    window.location.href = '../index.html';
};

window.cargarNombreUsuario = async function() {
    const el = document.getElementById('user-name');
    const emailEl = document.getElementById('user-email');
    
    if (el && el.textContent === 'Cargando...') el.textContent = 'Cargando datos...';
    
    try {
        const res = await apiCall('get_usuario_logueado');
        
        if (res.exito && res.usuario) {
            const u = res.usuario;
            const nombre = u.primer_nombre || 'Usuario';
            if (el) el.textContent = nombre;
            if (emailEl) emailEl.textContent = u.correo || '';
            // Actualizar sessionStorage con datos frescos
            sessionStorage.setItem('sc_uid', u.id);
            sessionStorage.setItem('sc_nombre', u.primer_nombre);
            sessionStorage.setItem('sc_email', u.correo);
            return u;
        } else {
            // Mostrar datos del cache sin borrar sc_uid (puede ser problema temporal de sesión)
            if (el) el.textContent = sessionStorage.getItem('sc_nombre') || 'Usuario';
            if (emailEl) emailEl.textContent = sessionStorage.getItem('sc_email') || 'No autenticado (Inicia sesión)';
        }
    } catch (e) {
        console.error('Error cargando usuario:', e);
        if (el) el.textContent = sessionStorage.getItem('sc_nombre') || 'Error al cargar';
    }
    return null;
};

window.cargarPerfil = async function(usuarioDatos) {
    try {
        // Si ya tenemos los datos del usuario, usarlos directamente
        let u = usuarioDatos;
        if (!u) {
            const res = await apiCall('get_usuario_logueado');
            if (!res.exito || !res.usuario) return;
            u = res.usuario;
        }
        const setVal = (id, val) => { 
            const el = document.getElementById(id); 
            if (el) el.value = val || '';
        };
        setVal('nombre', u.primer_nombre || '');
        setVal('segundo-nombre', u.segundo_nombre || '');
        setVal('apellido', u.apellidos || '');
        setVal('email', u.correo || '');
        setVal('telefono', u.telefono || '');
        setVal('ciudad', u.ciudad || '');
        setVal('documento', u.documento || '');
        setVal('fecha-nacimiento', u.fecha_nacimiento || '');
        setVal('bio', u.biografia || '');
    } catch (e) {
        console.error('Error cargando perfil:', e);
    }
};

window.restablecerFormulario = async function() {
    await cargarPerfil();
    showNotification('Formulario restablecido', 'info');
};

window.guardarPerfil = async function() {
    const btn = document.querySelector('#perfil-form button[type="submit"]');
    if (btn) btn.disabled = true;
    
    try {
        const datos = {
            primer_nombre: document.getElementById('nombre')?.value || '',
            segundo_nombre: document.getElementById('segundo-nombre')?.value || '',
            apellidos: document.getElementById('apellido')?.value || '',
            telefono: document.getElementById('telefono')?.value || '',
            ciudad: document.getElementById('ciudad')?.value || '',
            documento: document.getElementById('documento')?.value || '',
            fecha_nacimiento: document.getElementById('fecha-nacimiento')?.value || '',
            biografia: document.getElementById('bio')?.value || ''
        };
        const res = await apiCall('update_perfil', datos);
        if (res.exito) {
            showNotification('Perfil actualizado correctamente ✅', 'success');
            await cargarNombreUsuario();
        } else {
            showNotification('Error: ' + (res.mensaje || 'No se pudo guardar'), 'error');
        }
    } finally {
        if (btn) btn.disabled = false;
    }
};

window.cargarDirecciones = async function() {
    const res = await apiCall('get_direcciones');
    const container = document.getElementById('direcciones-lista');
    if (!container) return;
    
    if (!res.exito || !res.direcciones || res.direcciones.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📍</div>
                <h3>No tienes direcciones guardadas</h3>
                <p>Agrega una dirección para facilitar tus compras.</p>
                <button class="btn-primary" onclick="mostrarModalDireccion()">
                    <i class='bx bxs-plus-circle'></i> Agregar Primera Dirección
                </button>
            </div>`;
        return;
    }
    
    container.innerHTML = res.direcciones.map(d => `
        <div class="address-card ${d.es_predeterminada ? 'default' : ''}" data-id="${d.id}">
            ${d.es_predeterminada ? '<span class="address-badge">PREDETERMINADA</span>' : ''}
            <div class="address-title">${d.titulo}</div>
            <div class="address-text">
                ${d.calle}${d.barrio ? '<br>' + d.barrio : ''}<br>
                ${d.ciudad}, ${d.departamento || ''}, ${d.pais || 'Colombia'}<br>
                ${d.codigo_postal ? 'CP: ' + d.codigo_postal + '<br>' : ''}
                ${d.telefono ? 'Tel: ' + d.telefono : ''}
            </div>
            <div class="address-actions">
                <button onclick="editarDireccion(${d.id})">Editar</button>
                ${!d.es_predeterminada ? '<button onclick="establecerDireccionPredeterminada(' + d.id + ')">Establecer como predeterminada</button>' : ''}
                <button onclick="eliminarDireccion(${d.id})" style="color: #e63946;">Eliminar</button>
            </div>
        </div>`).join('');
};

window.mostrarModalDireccion = function(dir = null) {
    const modal = document.getElementById('modal-direccion') || crearModalDireccion();
    const form = document.getElementById('direccion-form');
    if (form) form.reset();
    if (dir) {
        document.getElementById('dir-id').value = dir.id;
        document.getElementById('dir-titulo').value = dir.titulo || '';
        document.getElementById('dir-tipo').value = dir.tipo || 'casa';
        document.getElementById('dir-calle').value = dir.calle || '';
        document.getElementById('dir-barrio').value = dir.barrio || '';
        document.getElementById('dir-ciudad').value = dir.ciudad || '';
        document.getElementById('dir-departamento').value = dir.departamento || '';
        document.getElementById('dir-pais').value = dir.pais || '';
        document.getElementById('dir-cp').value = dir.codigo_postal || '';
        document.getElementById('dir-telefono').value = dir.telefono || '';
    } else {
        document.getElementById('dir-id').value = '';
    }
    modal.classList.add('active');
};

function crearModalDireccion() {
    const div = document.createElement('div');
    div.id = 'modal-direccion';
    div.className = 'modal';
    div.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3 id="modal-dir-titulo">Agregar Dirección</h3>
                <button class="modal-close" onclick="cerrarModalDireccion()">&times;</button>
            </div>
            <form id="direccion-form">
                <input type="hidden" id="dir-id">
                <div class="form-group">
                    <label for="dir-titulo">Título</label>
                    <input type="text" id="dir-titulo" placeholder="Casa, Oficina, etc." required>
                </div>
                <div class="form-group">
                    <label for="dir-tipo">Tipo</label>
                    <select id="dir-tipo"><option value="casa">Casa</option><option value="oficina">Oficina</option><option value="otro">Otro</option></select>
                </div>
                <div class="form-group">
                    <label for="dir-calle">Dirección</label>
                    <input type="text" id="dir-calle" placeholder="Calle 123 # 45-67" required>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="dir-barrio">Barrio</label>
                        <input type="text" id="dir-barrio" placeholder="Barrio">
                    </div>
                    <div class="form-group">
                        <label for="dir-ciudad">Ciudad</label>
                        <input type="text" id="dir-ciudad" required>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="dir-departamento">Departamento</label>
                        <input type="text" id="dir-departamento" value="Santander">
                    </div>
                    <div class="form-group">
                        <label for="dir-pais">País</label>
                        <input type="text" id="dir-pais" value="Colombia">
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="dir-cp">Código Postal</label>
                        <input type="text" id="dir-cp" placeholder="68001">
                    </div>
                    <div class="form-group">
                        <label for="dir-telefono">Teléfono</label>
                        <input type="tel" id="dir-telefono" placeholder="300 123 4567">
                    </div>
                </div>
                <div style="margin-top: 20px; display: flex; gap: 12px;">
                    <button type="submit" class="btn-primary">Guardar</button>
                    <button type="button" class="btn-secondary" onclick="cerrarModalDireccion()">Cancelar</button>
                </div>
            </form>
        </div>`;
    document.body.appendChild(div);
    document.getElementById('direccion-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        await guardarDireccion();
    });
    return div;
}

window.cerrarModalDireccion = function() {
    const m = document.getElementById('modal-direccion');
    if (m) m.classList.remove('active');
};

window.guardarDireccion = async function() {
    const btn = document.querySelector('#direccion-form button[type="submit"]');
    if (btn && btn.disabled) return;
    if (btn) {
        btn.disabled = true;
        btn.textContent = 'Guardando...';
    }
    
    try {
        const id = document.getElementById('dir-id')?.value;
        const datos = {
            titulo: document.getElementById('dir-titulo')?.value,
            tipo: document.getElementById('dir-tipo')?.value,
            calle: document.getElementById('dir-calle')?.value,
            barrio: document.getElementById('dir-barrio')?.value,
            ciudad: document.getElementById('dir-ciudad')?.value,
            departamento: document.getElementById('dir-departamento')?.value,
            pais: document.getElementById('dir-pais')?.value,
            codigo_postal: document.getElementById('dir-cp')?.value,
            telefono: document.getElementById('dir-telefono')?.value
        };
        
        let res;
        if (id) {
            datos.id = id;
            res = await apiCall('update_direccion', datos);
        } else {
            res = await apiCall('add_direccion', datos);
        }
        
        if (res.exito) {
            showNotification(res.mensaje, 'success');
            cerrarModalDireccion();
            await cargarDirecciones();
        } else {
            showNotification('Error: ' + (res.mensaje || 'No se pudo guardar'), 'error');
        }
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.textContent = 'Guardar';
        }
    }
};

window.editarDireccion = async function(id) {
    const res = await apiCall('get_direcciones');
    if (res.exito && res.direcciones) {
        const dir = res.direcciones.find(d => d.id == id);
        if (dir) mostrarModalDireccion(dir);
    }
};

window.eliminarDireccion = async function(id) {
    if (!await showConfirm('¿Eliminar esta dirección?')) return;
    const res = await apiCall('delete_direccion', { id });
    if (res.exito) {
        showNotification('Dirección eliminada', 'success');
        cargarDirecciones();
    } else {
        showNotification('Error: ' + res.mensaje, 'error');
    }
};

window.establecerDireccionPredeterminada = async function(id) {
    const res = await apiCall('set_direccion_predeterminada', { id });
    if (res.exito) {
        showNotification('Dirección predeterminada actualizada', 'success');
        cargarDirecciones();
    } else {
        showNotification('Error: ' + res.mensaje, 'error');
    }
};

window.cargarMetodosPago = async function() {
    const res = await apiCall('get_metodos_pago');
    const container = document.getElementById('metodos-pago-lista');
    if (!container) return;
    
    if (!res.exito || !res.metodos || res.metodos.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">💳</div>
                <h3>No tienes métodos de pago guardados</h3>
                <p>Agrega una tarjeta o cuenta bancaria para facilitar tus pagos.</p>
                <button class="btn-primary" onclick="mostrarModalMetodoPago()">
                    <i class='bx bxs-plus-circle'></i> Agregar Primer Método
                </button>
            </div>`;
        return;
    }
    
    container.innerHTML = res.metodos.map(m => `
        <div class="payment-card ${m.es_predeterminado ? 'default' : ''}" data-id="${m.id}">
            <div class="payment-icon">${m.tipo === 'cuenta_bancaria' ? '🏦' : '💳'}</div>
            <div class="payment-info">
                <div class="payment-name">${m.titulo}${m.es_predeterminado ? ' (Predeterminada)' : ''}</div>
                <div class="payment-detail">${m.numero_enmascarado}${m.mes_expiracion ? ' • Expira: ' + m.mes_expiracion + '/' + m.anio_expiracion : ''}</div>
            </div>
            <div class="address-actions">
                ${!m.es_predeterminado ? '<button onclick="establecerMetodoPredeterminado(' + m.id + ')">Establecer como predeterminada</button>' : ''}
                <button onclick="eliminarMetodoPago(${m.id})" style="color: #e63946;">Eliminar</button>
            </div>
        </div>`).join('');
};

window.mostrarModalMetodoPago = function() {
    const modal = document.getElementById('modal-metodo-pago') || crearModalMetodoPago();
    document.getElementById('metodo-pago-form')?.reset();
    document.getElementById('metodo-id').value = '';
    modal.classList.add('active');
};

function crearModalMetodoPago() {
    const div = document.createElement('div');
    div.id = 'modal-metodo-pago';
    div.className = 'modal';
    div.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Agregar Método de Pago</h3>
                <button class="modal-close" onclick="cerrarModalMetodoPago()">&times;</button>
            </div>
            <form id="metodo-pago-form">
                <input type="hidden" id="metodo-id">
                <div class="form-group">
                    <label for="metodo-titulo">Título</label>
                    <input type="text" id="metodo-titulo" placeholder="Visa Personal, Cuenta Bancolombia" required>
                </div>
                <div class="form-group">
                    <label for="metodo-tipo">Tipo</label>
                    <select id="metodo-tipo"><option value="tarjeta_credito">Tarjeta de Crédito</option><option value="tarjeta_debito">Tarjeta de Débito</option><option value="cuenta_bancaria">Cuenta Bancaria</option></select>
                </div>
                <div class="form-group">
                    <label for="metodo-numero">Número de tarjeta</label>
                    <input type="text" id="metodo-numero" placeholder="1234 5678 9012 3456" maxlength="19">
                </div>
                <div class="form-group">
                    <label for="metodo-titular">Nombre del titular</label>
                    <input type="text" id="metodo-titular" placeholder="Nombre como aparece en la tarjeta">
                </div>
                <div class="form-group">
                    <label for="metodo-marca">Marca</label>
                    <input type="text" id="metodo-marca" placeholder="Visa, Mastercard, etc.">
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="metodo-mes">Mes de expiración</label>
                        <input type="text" id="metodo-mes" placeholder="MM" maxlength="2">
                    </div>
                    <div class="form-group">
                        <label for="metodo-anio">Año de expiración</label>
                        <input type="text" id="metodo-anio" placeholder="YYYY" maxlength="4">
                    </div>
                </div>
                <div style="margin-top: 20px; display: flex; gap: 12px;">
                    <button type="submit" class="btn-primary">Guardar</button>
                    <button type="button" class="btn-secondary" onclick="cerrarModalMetodoPago()">Cancelar</button>
                </div>
            </form>
        </div>`;
    document.body.appendChild(div);
    document.getElementById('metodo-pago-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        await guardarMetodoPago();
    });
    return div;
}

window.cerrarModalMetodoPago = function() {
    const m = document.getElementById('modal-metodo-pago');
    if (m) m.classList.remove('active');
};

window.guardarMetodoPago = async function() {
    const btn = document.querySelector('#metodo-pago-form button[type="submit"]');
    if (btn && btn.disabled) return;
    if (btn) {
        btn.disabled = true;
        btn.textContent = 'Guardando...';
    }
    
    try {
        const datos = {
            titulo: document.getElementById('metodo-titulo')?.value,
            tipo: document.getElementById('metodo-tipo')?.value,
            numero: document.getElementById('metodo-numero')?.value.replace(/\s/g, ''),
            titular: document.getElementById('metodo-titular')?.value,
            marca: document.getElementById('metodo-marca')?.value,
            mes_expiracion: document.getElementById('metodo-mes')?.value,
            anio_expiracion: document.getElementById('metodo-anio')?.value
        };
        const res = await apiCall('add_metodo_pago', datos);
        if (res.exito) {
            showNotification(res.mensaje, 'success');
            cerrarModalMetodoPago();
            await cargarMetodosPago();
        } else {
            showNotification('Error: ' + (res.mensaje || 'No se pudo guardar'), 'error');
        }
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.textContent = 'Guardar';
        }
    }
};

window.eliminarMetodoPago = async function(id) {
    if (!await showConfirm('¿Eliminar este método de pago?')) return;
    const res = await apiCall('delete_metodo_pago', { id });
    if (res.exito) {
        showNotification('Método de pago eliminado', 'success');
        cargarMetodosPago();
    } else {
        showNotification('Error: ' + res.mensaje, 'error');
    }
};

window.establecerMetodoPredeterminado = async function(id) {
    const res = await apiCall('set_metodo_pago_predeterminado', { id });
    if (res.exito) {
        showNotification('Método de pago predeterminado actualizado', 'success');
        cargarMetodosPago();
    } else {
        showNotification('Error: ' + res.mensaje, 'error');
    }
};

window.cargarHistorialPedidos = async function() {
    const res = await apiCall('get_historial_pedidos');
    const container = document.getElementById('historial-pedidos-lista');
    if (!container) return;
    
    if (!res.exito) {
        container.innerHTML = `<div class="empty-state"><h3>Error al cargar</h3><p>${res.mensaje || 'Hubo un problema con la base de datos.'}</p></div>`;
        return;
    }

    if (!res.pedidos || res.pedidos.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📦</div>
                <h3>No has realizado pedidos aún</h3>
                <p>Explora nuestro catálogo y realiza tu primera compra.</p>
                <a href="todo.html" class="btn-primary">Ir a Tienda</a>
            </div>`;
        return;
    }
    
    const estadoClase = { 'completado': 'completed', 'pendiente': 'pendiente', 'pagado': 'completed', 'enviado': 'shipped', 'cancelado': 'cancelled' };
    container.innerHTML = res.pedidos.map(o => {
        const dateObj = new Date(o.fecha_creacion);
        const dateStr = dateObj.toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });
        const timeStr = dateObj.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });

        const htmlDetalles = (o.detalles || []).map(p => `
            <div style="width: 100%; background: #f8f9fa; padding: 16px; border-radius: 10px; margin-bottom: 10px;">
                <div style="font-weight:bold; margin-bottom: 8px; color: #1a3d6b; font-size: 0.95rem;">🗓️ Fecha de compra: ${dateStr}</div>
                <div style="display: flex; gap: 15px; align-items: start;">
                    <div style="text-align: center; width: 100px;">
                        <img src="${p.imagen ? '../' + p.imagen : '../assets/images/default.jpg'}" alt="${p.nombre}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 8px; border: 1px solid #ddd;">
                        <div style="font-size: 0.75rem; color: #888; margin-top: 5px;"><i class="bx bxs-time"></i> ${timeStr}</div>
                    </div>
                    <div style="flex: 1; padding-top: 5px;">
                        <div style="font-size: 1.1rem; font-weight: bold; color: #0f2a4a; margin-bottom: 4px;">${p.nombre}</div>
                        <div style="font-size: 0.85rem; color: #666; margin-bottom: 4px;">Precio Unitario: $${parseInt(p.precio_unitario || 0).toLocaleString('es-CO')}</div>
                        <div style="font-size: 0.85rem; color: #666;">Cantidad: x${p.cantidad}</div>
                    </div>
                    <div style="text-align: right; padding-top: 5px;">
                        <div style="font-size: 1.1rem; font-weight: bold; color: #e63946;">$${(parseInt(p.precio_unitario) * parseInt(p.cantidad)).toLocaleString('es-CO')}</div>
                    </div>
                </div>
            </div>
        `).join('');

        return `
        <div class="order-card" style="box-shadow: 0 4px 15px rgba(0,0,0,0.05);">
            <div class="order-header" style="align-items: center;">
                <div class="order-info">
                    <h4>Pedido #${o.id_formateado}</h4>
                </div>
                <span class="order-status ${estadoClase[o.estado] || ''}">${(o.estado || 'Desconocido').toUpperCase()}</span>
            </div>
            <div class="order-items" style="flex-direction: column;">
                ${htmlDetalles || '<div class="order-item" style="width: 100%; background: #f8f9fa; padding: 16px; border-radius: 10px; color: #666;">Sin productos disponibles</div>'}
            </div>
            <div class="order-total">
                <div class="order-total-label">Total del Pedido</div>
                <div class="order-total-amount">$${parseInt(o.total || 0).toLocaleString('es-CO')}</div>
            </div>
            <div class="address-actions" style="margin-top: 16px;">
                <button onclick="verDetallesPedido('${o.id_formateado}', '${o.direccion_envio}', ${o.total}, '${o.estado}', '${o.fecha_creacion}')">Ver Detalles</button>
                ${(o.estado === 'pendiente' || o.estado === 'pagado') ? `<button style="color: #e63946;" onclick="cancelarPedido(${o.id})">Cancelar Producto / Pedido</button>` : ''}
                ${o.estado === 'enviado' ? '<button>Seguir Envío</button>' : ''}
                <button>Descargar Factura</button>
            </div>
        </div>`;
    }).join('');
};

window.cancelarPedido = async function(id) {
    if (!await showConfirm('¿Estás seguro de que deseas cancelar este pedido? Esta acción es irreversible.')) return;
    const res = await apiCall('cancelar_pedido', { id });
    if (res.exito) {
        showNotification('Pedido cancelado exitosamente.', 'success');
        cargarHistorialPedidos();
    } else {
        showNotification(res.mensaje, 'error');
    }
};

window.verDetallesPedido = function(idFormat, strDireccion, total, estado, fecha) {
    const modal = document.getElementById('modal-detalle-pedido') || crearModalDetallePedido();
    document.getElementById('detalle-pedido-id').textContent = idFormat;
    document.getElementById('detalle-pedido-estado').textContent = estado.toUpperCase();
    document.getElementById('detalle-pedido-fecha').textContent = new Date(fecha).toLocaleString('es-CO', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    document.getElementById('detalle-pedido-direccion').textContent = strDireccion || 'No registrada o a coordinar';
    document.getElementById('detalle-pedido-total').textContent = `$${parseInt(total).toLocaleString('es-CO')}`;
    modal.classList.add('active');
};

function crearModalDetallePedido() {
    const div = document.createElement('div');
    div.id = 'modal-detalle-pedido';
    div.className = 'modal';
    div.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Detalles de la Orden <span id="detalle-pedido-id" style="color:#e63946;"></span></h3>
                <button class="modal-close" onclick="document.getElementById('modal-detalle-pedido').classList.remove('active')">&times;</button>
            </div>
            <div style="padding: 10px 0;">
                <p><strong>Estado:</strong> <span id="detalle-pedido-estado" style="font-weight:bold; color:#1a3d6b;"></span></p>
                <p><strong>Fecha Exacta:</strong> <br><span id="detalle-pedido-fecha"></span></p>
                <p style="margin-top: 10px;"><strong>Dirección de Envío / Ubicación:</strong> <br> <span id="detalle-pedido-direccion" style="color:#666;"></span></p>
                <div style="margin-top: 15px; border-top: 1px solid #ddd; padding-top: 15px;">
                    <h2 style="font-size: 1.2rem; color: #0f2a4a; display: flex; justify-content: space-between;">
                        Gran Total: 
                        <span id="detalle-pedido-total" style="color: #e63946;"></span>
                    </h2>
                </div>
            </div>
            <div style="margin-top: 20px; display: flex; justify-content: flex-end;">
                <button class="btn-primary" onclick="document.getElementById('modal-detalle-pedido').classList.remove('active')">Cerrar</button>
            </div>
        </div>`;
    document.body.appendChild(div);
    return div;
}

window.cargarPreferencias = async function() {
    const res = await apiCall('get_preferencias');
    if (!res.exito || !res.preferencias) return;
    const p = res.preferencias;
    const setCheck = (id, val) => { const el = document.getElementById(id); if (el) el.checked = parseInt(val) === 1; };
    setCheck('notif-promociones', p.notificaciones_promociones);
    setCheck('notif-nuevos', p.notificaciones_nuevos_productos);
    setCheck('notif-pedidos', p.notificaciones_estado_pedidos);
    setCheck('notif-newsletter', p.notificaciones_newsletter);
    setCheck('notif-mantenimiento', p.notificaciones_mantenimiento);
    setCheck('priv-perfil', p.perfil_publico);
    setCheck('priv-historial', p.historial_compras_privado);
    setCheck('priv-cookies', p.cookies_personalizacion);
    setCheck('priv-analisis', p.analisis_datos);
    const langEl = document.getElementById('pref-idioma');
    if (langEl) langEl.value = p.idioma || 'es';
    const currEl = document.getElementById('pref-moneda');
    if (currEl) currEl.value = p.moneda || 'COP';
};

window.guardarPreferencias = async function() {
    const datos = {
        notificaciones_promociones: document.getElementById('notif-promociones')?.checked ? 1 : 0,
        notificaciones_nuevos_productos: document.getElementById('notif-nuevos')?.checked ? 1 : 0,
        notificaciones_estado_pedidos: document.getElementById('notif-pedidos')?.checked ? 1 : 0,
        notificaciones_newsletter: document.getElementById('notif-newsletter')?.checked ? 1 : 0,
        notificaciones_mantenimiento: document.getElementById('notif-mantenimiento')?.checked ? 1 : 0,
        perfil_publico: document.getElementById('priv-perfil')?.checked ? 1 : 0,
        historial_compras_privado: document.getElementById('priv-historial')?.checked ? 1 : 0,
        cookies_personalizacion: document.getElementById('priv-cookies')?.checked ? 1 : 0,
        analisis_datos: document.getElementById('priv-analisis')?.checked ? 1 : 0,
        idioma: document.getElementById('pref-idioma')?.value,
        moneda: document.getElementById('pref-moneda')?.value
    };
    const res = await apiCall('update_preferencias', datos);
    if (res.exito) {
        showNotification('Preferencias guardadas correctamente ✅', 'success');
    } else {
        showNotification('Error: ' + res.mensaje, 'error');
    }
};

window.cargarSeguridad = async function() {
    const res = await apiCall('get_seguridad');
    if (!res.exito || !res.seguridad) return;
    const s = res.seguridad;
    const fechaEl = document.getElementById('seguridad-fecha-password');
    if (fechaEl && s.ultimo_cambio_contrasena) {
        const fecha = new Date(s.ultimo_cambio_contrasena).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });
        fechaEl.textContent = 'Última actualización: ' + fecha;
    }
    const faEl = document.getElementById('2fa-status');
    if (faEl) faEl.textContent = s.dos_factores_activado ? 'Activado' : 'Desactivado';
};

window.cambiarPassword = async function() {
    const nueva = prompt('Ingresa la nueva contraseña (mínimo 8 caracteres):');
    if (!nueva || nueva.length < 8) {
        showNotification('La contraseña debe tener al menos 8 caracteres', 'error');
        return;
    }
    const res = await apiCall('cambiar_contrasena', { nueva_contrasena: nueva });
    if (res.exito) {
        showNotification('Contraseña actualizada correctamente ✅', 'success');
    } else {
        showNotification('Error: ' + res.mensaje, 'error');
    }
};

window.eliminarCuenta = async function() {
    const confirmacion = await showConfirm('🚨 ¿Estás MÚY SEGURO de que deseas eliminar tu cuenta permanentemente?🚨\n\nEsta acción eliminará todos tus datos, compras y listas. NO SE PUEDE DESHACER.');
    
    if (confirmacion) {
        const dobleConfirmacion = await showConfirm('Ultima advertencia: ¿Realmente deseas proceder con la eliminación?');
        if (dobleConfirmacion) {
            const res = await apiCall('eliminar_cuenta');
            if (res.exito) {
                showNotification('Tu cuenta ha sido eliminada. Ya no podrás iniciar sesión sin crear una nueva.');
                sessionStorage.removeItem('sc_uid');
                sessionStorage.removeItem('sc_nombre');
                sessionStorage.removeItem('sc_email');
                window.location.href = '../index.html';
            } else {
                showNotification('Error al eliminar cuenta: ' + res.mensaje, 'error');
            }
        }
    }
};

window.cargarConfiguracion = async function() {
    // Una sola llamada para obtener el usuario — el _uid_fallback se envía automáticamente
    const res = await apiCall('get_usuario_logueado');
    
    if (res.exito && res.usuario) {
        const u = res.usuario;
        // Actualizar sidebar
        const el = document.getElementById('user-name');
        const emailEl = document.getElementById('user-email');
        const nombre = u.primer_nombre || 'Usuario';
        if (el) el.textContent = nombre;
        if (emailEl) emailEl.textContent = u.correo || '';
        // Actualizar sessionStorage
        sessionStorage.setItem('sc_uid', u.id);
        sessionStorage.setItem('sc_nombre', u.primer_nombre);
        sessionStorage.setItem('sc_email', u.correo);
        // Llenar formulario de perfil con los datos ya obtenidos
        await cargarPerfil(u);
    } else {
        // Sin sesión — mostrar datos del cache
        const el = document.getElementById('user-name');
        const emailEl = document.getElementById('user-email');
        if (el) el.textContent = sessionStorage.getItem('sc_nombre') || 'Invitado';
        if (emailEl) emailEl.textContent = 'No autenticado (Inicia sesión)';
    }
    
    // Cargar el resto de secciones en paralelo
    await Promise.all([
        window.cargarDirecciones(),
        window.cargarMetodosPago(),
        window.cargarHistorialPedidos(),
        window.cargarPreferencias(),
        window.cargarSeguridad()
    ]);
};

window.initConfiguracion = function() {
    if (!document.getElementById('config-sidebar')) return;
    console.log('Inicializando configuración...');
    const menuLinks = document.querySelectorAll('.config-menu a');
    const sections = document.querySelectorAll('.config-section');
    menuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('data-section');
            menuLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            sections.forEach(s => s.classList.remove('active'));
            const targetSec = document.getElementById(target);
            if (targetSec) targetSec.classList.add('active');
        });
    });
    const perfilForm = document.getElementById('perfil-form');
    if (perfilForm) {
        perfilForm.addEventListener('submit', (e) => {
            e.preventDefault();
            window.guardarPerfil();
        });
    }
    const notifForm = document.getElementById('notif-form');
    if (notifForm) {
        notifForm.addEventListener('submit', (e) => {
            e.preventDefault();
            window.guardarPreferencias();
        });
    }
    const privForm = document.getElementById('priv-form');
    if (privForm) {
        privForm.addEventListener('submit', (e) => {
            e.preventDefault();
            window.guardarPreferencias();
        });
    }
    const prefForm = document.getElementById('pref-form');
    if (prefForm) {
        prefForm.addEventListener('submit', (e) => {
            e.preventDefault();
            window.guardarPreferencias();
        });
    }
    const logoutBtn = document.getElementById('btn-logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => window.logout());
    }
    console.log('Llamando cargarConfiguracion...');
    setTimeout(() => window.cargarConfiguracion(), 600);
};
