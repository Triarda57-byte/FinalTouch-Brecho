// Produtos: Vestidos de Gala e Carteiras
const PRODUCTS = [
    {
        id: 1,
        name: "Vestido de Gala Verde",
        category: "vestidos",
        categoryLabel: "Vestidos de Gala",
        price: 4000,
        sizes: ["S", "M", "L"],
        image: "img/vestido.png"
    },
    {
        id: 2,
        name: "Vestido de Gala Azul",
        category: "vestidos",
        categoryLabel: "Vestidos de Gala",
        price: 4000,
        sizes: ["S", "M", "L"],
        image: "img/vestido1.png"
    },
    {
        id: 3,
        name: "Vestido de Gala Vermelho",
        category: "vestidos",
        categoryLabel: "Vestidos de Gala",
        price: 3500,
        sizes: ["S", "M", "L"],
        image: "img/vestido2.png"
    },
    {
        id: 4,
        name: "Vestido de Gala Verde Claro",
        category: "vestidos",
        categoryLabel: "Vestidos de Gala",
        price: 3000,
        sizes: ["S", "M", "L"],
        image: "img/vestido3.png"
    },
    {
        id: 5,
        name: "Vestido de Gala Preto",
        category: "vestidos",
        categoryLabel: "Vestidos de Gala",
        price: 3500,
        sizes: ["S", "M", "L"],
        image: "img/vestido4.png"
    },
    {
        id: 6,
        name: "Vestido de Gala Lilás",
        category: "vestidos",
        categoryLabel: "Vestidos de Gala",
        price: 3500,
        sizes: ["S", "M", "L"],
        image: "img/vestido5.png"
    },
    {
        id: 7,
        name: "Carteira Elegance",
        category: "carteiras",
        categoryLabel: "Carteiras",
        price: 1500,
        sizes: ["Único"],
        image: "img/carteira1.webp"
    },
    {
        id: 8,
        name: "Carteira de Ombro Clássica",
        category: "carteiras",
        categoryLabel: "Carteiras",
        price: 1800,
        sizes: ["Único"],
        image: "img/carteira2.avif"
    }
];

// Serviços de Make Up (com marcação dedicada)
const SERVICES = [
    {
        id: 101,
        name: "Maquilhagem para Eventos",
        categoryLabel: "Serviço de Make Up",
        price: 1500,
        description: "Produção completa para casamentos, festas de gala, aniversários e eventos corporativos.",
        image: "img/wakeup1.png"
    },
    {
        id: 102,
        name: "Make Up para Noiva / Madrinha",
        categoryLabel: "Serviço de Make Up",
        price: 2500,
        description: "Atendimento personalizado com acompanhamento de longa duração e produtos de alta qualidade.",
        image: "img/wakeup2.png"
    },
    {
        id: 103,
        name: "Cursos e Formações de Make Up",
        categoryLabel: "Formação",
        price: 3500,
        description: "Formações práticas para quem pretende iniciar ou aperfeiçoar competências em maquilhagem profissional.",
        image: "img/wakeup3.png"
    }
];

const WHATSAPP_NUMBER = "258843321333";
let cart = [];
let selectedService = null;

// DOM
const productGrid = document.getElementById('product-grid');
const makeupGrid = document.getElementById('makeup-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
const cartCount = document.getElementById('cart-count');
const cartOpenBtn = document.getElementById('cart-open-btn');
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const cartClose = document.getElementById('cart-close');
const cartItemsContainer = document.getElementById('cart-items');
const cartEmpty = document.getElementById('cart-empty');
const cartFooter = document.getElementById('cart-footer');
const cartTotalValue = document.getElementById('cart-total-value');
const continueShoppingBtn = document.getElementById('continue-shopping-btn');
const continueShoppingEmpty = document.getElementById('continue-shopping-empty');
const checkoutBtn = document.getElementById('checkout-btn');

const checkoutModal = document.getElementById('checkout-modal');
const checkoutOverlay = document.getElementById('checkout-overlay');
const checkoutClose = document.getElementById('checkout-close');
const checkoutSummary = document.getElementById('checkout-summary');
const checkoutForm = document.getElementById('checkout-form');
const backToCartBtn = document.getElementById('back-to-cart-btn');

const bookingModal = document.getElementById('booking-modal');
const bookingOverlay = document.getElementById('booking-overlay');
const bookingClose = document.getElementById('booking-close');
const bookingServiceSummary = document.getElementById('booking-service-summary');
const bookingForm = document.getElementById('booking-form');
const bookingCancelBtn = document.getElementById('booking-cancel-btn');

const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('.theme-icon');

// Lightbox DOM
const lightbox = document.getElementById('image-lightbox');
const lightboxOverlay = document.getElementById('lightbox-overlay');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');

function formatMT(value) {
    return value.toLocaleString('pt-PT') + " MT";
}

// Renderizar Produtos e Carteiras
function renderProducts(categoryFilter = 'all') {
    productGrid.innerHTML = '';

    const filtered = categoryFilter === 'all'
        ? PRODUCTS
        : PRODUCTS.filter(p => p.category === categoryFilter);

    filtered.forEach(product => {
        const card = document.createElement('article');
        card.className = 'product-card';

        const sizeOptions = product.sizes
            .map(size => `<option value="${size}">${size}</option>`)
            .join('');

        card.innerHTML = `
            <div class="product-image" data-id="${product.id}" data-type="product" role="button" tabindex="0" aria-label="Ampliar imagem de ${product.name}">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <button type="button" class="zoom-btn" data-id="${product.id}" data-type="product" aria-label="Ver imagem ampliada de ${product.name}">
                    Ampliar
                </button>
            </div>
            <div class="product-info">
                <span class="product-category">${product.categoryLabel}</span>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">${formatMT(product.price)}</p>
                <div class="size-selector">
                    <label for="size-${product.id}">Opção / Tamanho</label>
                    <select id="size-${product.id}" aria-label="Selecionar opção para ${product.name}">
                        ${sizeOptions}
                    </select>
                </div>
                <button class="btn btn-primary add-to-cart-btn" data-id="${product.id}">
                    Adicionar ao Pedido
                </button>
            </div>
        `;

        productGrid.appendChild(card);
    });

    attachProductEvents();
}

// Renderizar Serviços de Make Up com botão de Marcação
function renderServices() {
    makeupGrid.innerHTML = '';

    SERVICES.forEach(service => {
        const card = document.createElement('article');
        card.className = 'makeup-card';

        card.innerHTML = `
            <div class="makeup-card-image" data-id="${service.id}" data-type="service" role="button" tabindex="0" aria-label="Ampliar imagem de ${service.name}">
                <img src="${service.image}" alt="${service.name}" loading="lazy">
                <button type="button" class="zoom-btn" data-id="${service.id}" data-type="service" aria-label="Ver imagem ampliada de ${service.name}">
                    Ampliar
                </button>
            </div>
            <div class="makeup-card-body">
                <h3>${service.name}</h3>
                <p class="service-price">${formatMT(service.price)}</p>
                <p>${service.description}</p>
                <button class="btn btn-primary book-service-btn" data-id="${service.id}">
                    Agendar Serviço
                </button>
            </div>
        `;

        makeupGrid.appendChild(card);
    });

    // Eventos dos botões de agendar
    document.querySelectorAll('.book-service-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.currentTarget.getAttribute('data-id'), 10);
            const service = SERVICES.find(s => s.id === id);
            openBookingModal(service);
        });
    });

    // Eventos de zoom nos serviços
    document.querySelectorAll('.makeup-card-image').forEach(imgContainer => {
        imgContainer.addEventListener('click', () => {
            const id = parseInt(imgContainer.getAttribute('data-id'), 10);
            const service = SERVICES.find(s => s.id === id);
            openLightbox(service);
        });

        imgContainer.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const id = parseInt(imgContainer.getAttribute('data-id'), 10);
                const service = SERVICES.find(s => s.id === id);
                openLightbox(service);
            }
        });
    });

    document.querySelectorAll('.makeup-card-image .zoom-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(e.currentTarget.getAttribute('data-id'), 10);
            const service = SERVICES.find(s => s.id === id);
            openLightbox(service);
        });
    });
}

function attachProductEvents() {
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.currentTarget.getAttribute('data-id'), 10);
            const product = PRODUCTS.find(p => p.id === id);
            const sizeSelect = document.getElementById(`size-${id}`);
            const chosenSize = sizeSelect ? sizeSelect.value : '';
            addToCart(product, chosenSize);
        });
    });

    document.querySelectorAll('.product-image').forEach(imgContainer => {
        imgContainer.addEventListener('click', () => {
            const id = parseInt(imgContainer.getAttribute('data-id'), 10);
            const product = PRODUCTS.find(p => p.id === id);
            openLightbox(product);
        });

        imgContainer.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const id = parseInt(imgContainer.getAttribute('data-id'), 10);
                const product = PRODUCTS.find(p => p.id === id);
                openLightbox(product);
            }
        });
    });

    document.querySelectorAll('.product-image .zoom-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(e.currentTarget.getAttribute('data-id'), 10);
            const product = PRODUCTS.find(p => p.id === id);
            openLightbox(product);
        });
    });
}

// Lightbox
function openLightbox(item) {
    if (!item) return;
    lightboxImg.src = item.image;
    lightboxImg.alt = item.name;
    lightboxCaption.textContent = `${item.name} — ${item.categoryLabel || 'Serviço'} — ${formatMT(item.price)}`;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
}

function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = '';
    document.body.style.overflow = '';
}

// Carrinho (Produtos e Alugueres)
function addToCart(product, size) {
    const existingItem = cart.find(item => item.product.id === product.id && item.size === size);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ product, size, quantity: 1 });
    }
    updateCartUI();
    openCartDrawer();
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartEmpty.hidden = false;
        cartFooter.hidden = true;
        return;
    }

    cartEmpty.hidden = true;
    cartFooter.hidden = false;

    let total = 0;

    cart.forEach((item, index) => {
        const subtotal = item.product.price * item.quantity;
        total += subtotal;

        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';

        const isRental = item.product.category === 'vestidos' ? '[Aluguer] ' : '';

        itemEl.innerHTML = `
            <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h3 class="cart-item-title">${isRental}${item.product.name}</h3>
                <p class="cart-item-meta">Opção: ${item.size} | Qtd: ${item.quantity}</p>
                <p class="cart-item-price">${formatMT(subtotal)}</p>
                <button class="cart-item-remove" data-index="${index}" aria-label="Remover ${item.product.name} do pedido">
                    Remover
                </button>
            </div>
        `;

        cartItemsContainer.appendChild(itemEl);
    });

    cartTotalValue.textContent = formatMT(total);

    cartItemsContainer.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(e.currentTarget.getAttribute('data-index'), 10);
            cart.splice(index, 1);
            updateCartUI();
        });
    });
}

function openCartDrawer() {
    cartDrawer.hidden = false;
    document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
    cartDrawer.hidden = true;
    document.body.style.overflow = '';
}

// Checkout de Produtos
function openCheckoutModal() {
    if (cart.length === 0) return;

    let total = 0;
    let summaryHTML = '';

    cart.forEach(item => {
        const subtotal = item.product.price * item.quantity;
        total += subtotal;
        const isRental = item.product.category === 'vestidos' ? '[Aluguer] ' : '';
        summaryHTML += `
            <div class="order-summary-item">
                <span>${isRental}${item.product.name} (${item.size}) x${item.quantity}</span>
                <span>${formatMT(subtotal)}</span>
            </div>
        `;
    });

    summaryHTML += `
        <div class="order-summary-item">
            <span>Total Estimado</span>
            <span>${formatMT(total)}</span>
        </div>
    `;

    checkoutSummary.innerHTML = summaryHTML;

    closeCartDrawer();
    checkoutModal.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('client-name').focus();
}

function closeCheckoutModal() {
    checkoutModal.hidden = true;
    document.body.style.overflow = '';
}

checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const name = document.getElementById('client-name').value.trim();
    const phone = document.getElementById('client-phone').value.trim();
    const date = document.getElementById('client-date').value.trim();
    const notes = document.getElementById('client-notes').value.trim();

    let total = 0;
    let message = `*Novo Pedido - Final Touch Brechó & Make Up*\n\n`;
    message += `*Itens Selecionados:*\n`;

    cart.forEach((item, i) => {
        const subtotal = item.product.price * item.quantity;
        total += subtotal;
        const tipo = item.product.category === 'vestidos' ? '[ALUGUER] ' : '';
        message += `${i + 1}. ${tipo}${item.product.name} | Opção: ${item.size} | Qtd: ${item.quantity} | ${formatMT(subtotal)}\n`;
    });

    message += `\n*Total Estimado:* ${formatMT(total)}\n\n`;
    message += `*Dados do Cliente:*\n`;
    message += `*Nome:* ${name}\n`;
    message += `*Telefone:* ${phone}\n`;

    if (date) message += `*Data do Evento / Levantamento:* ${date}\n`;
    if (notes) message += `*Observações:* ${notes}\n`;

    message += `\nAguardo confirmação de disponibilidade e condições de aluguer.`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
});

// Booking de Serviços de Make Up
function openBookingModal(service) {
    if (!service) return;
    selectedService = service;

    bookingServiceSummary.innerHTML = `
        <div class="order-summary-item">
            <span>${service.name}</span>
            <span>${formatMT(service.price)}</span>
        </div>
        <div class="order-summary-item">
            <span>${service.categoryLabel}</span>
            <span>Marcação com data e hora</span>
        </div>
    `;

    bookingModal.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('booking-name').focus();
}

function closeBookingModal() {
    bookingModal.hidden = true;
    document.body.style.overflow = '';
    bookingForm.reset();
    selectedService = null;
}

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!selectedService) return;

    const name = document.getElementById('booking-name').value.trim();
    const phone = document.getElementById('booking-phone').value.trim();
    const date = document.getElementById('booking-date').value;
    const time = document.getElementById('booking-time').value;
    const location = document.getElementById('booking-location').value;
    const notes = document.getElementById('booking-notes').value.trim();

    let message = `*Nova Marcação de Serviço - Final Touch Make Up*\n\n`;
    message += `*Serviço:* ${selectedService.name}\n`;
    message += `*Valor:* ${formatMT(selectedService.price)}\n\n`;
    message += `*Dados da Marcação:*\n`;
    message += `*Nome:* ${name}\n`;
    message += `*Telefone:* ${phone}\n`;
    message += `*Data:* ${date}\n`;
    message += `*Hora:* ${time}\n`;
    message += `*Local:* ${location}\n`;

    if (notes) message += `*Observações:* ${notes}\n`;

    message += `\nAguardo confirmação da disponibilidade para a data e hora indicadas.`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
});

// Eventos
cartOpenBtn.addEventListener('click', openCartDrawer);
cartClose.addEventListener('click', closeCartDrawer);
cartOverlay.addEventListener('click', closeCartDrawer);

continueShoppingBtn.addEventListener('click', () => {
    closeCartDrawer();
    document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
});

continueShoppingEmpty.addEventListener('click', () => {
    closeCartDrawer();
    document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
});

checkoutBtn.addEventListener('click', openCheckoutModal);
checkoutClose.addEventListener('click', closeCheckoutModal);
checkoutOverlay.addEventListener('click', closeCheckoutModal);
backToCartBtn.addEventListener('click', () => {
    closeCheckoutModal();
    openCartDrawer();
});

bookingClose.addEventListener('click', closeBookingModal);
bookingOverlay.addEventListener('click', closeBookingModal);
bookingCancelBtn.addEventListener('click', closeBookingModal);

lightboxOverlay.addEventListener('click', closeLightbox);
lightboxClose.addEventListener('click', closeLightbox);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (!lightbox.hidden) closeLightbox();
        if (!bookingModal.hidden) closeBookingModal();
        if (!checkoutModal.hidden) closeCheckoutModal();
        if (!cartDrawer.hidden) closeCartDrawer();
    }
});

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProducts(btn.getAttribute('data-category'));
    });
});

const menuToggle = document.getElementById('menu-toggle');
const primaryNav = document.getElementById('primary-navigation');

menuToggle.addEventListener('click', () => {
    const isOpen = primaryNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', isOpen);
});

primaryNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        primaryNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
    });
});

themeToggle.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-mode');
    themeIcon.textContent = isDark ? 'Claro' : 'Escuro';
    themeToggle.setAttribute('aria-label', isDark ? 'Mudar para modo claro' : 'Mudar para modo escuro');
    localStorage.setItem('finaltouch-theme', isDark ? 'dark' : 'light');
});

const savedTheme = localStorage.getItem('finaltouch-theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeIcon.textContent = 'Claro';
}

document.getElementById('year').textContent = new Date().getFullYear();

renderProducts();
renderServices();
updateCartUI();