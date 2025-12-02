const products = [
    { id: 1, brand: "MAC", name: "Ruby Woo Lipstick", country: "USA", price: 19.00, currency: "USD", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400" },
    { id: 2, brand: "Estée Lauder", name: "Double Wear Foundation", country: "USA", price: 42.00, currency: "USD", image: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=400" },
    { id: 3, brand: "Lancôme", name: "Hypnôse Mascara", country: "Francia", price: 28.50, currency: "EUR", image: "https://images.unsplash.com/photo-1512207736890-6ffed8a84e8d?w=400" },
    { id: 4, brand: "Dior", name: "Diorshow Mascara", country: "Francia", price: 32.00, currency: "EUR", image: "https://images.unsplash.com/photo-1583241800698-6ca868dc948b?w=400" },
    { id: 5, brand: "Chanel", name: "Rouge Allure Lipstick", country: "Francia", price: 38.00, currency: "EUR", image: "https://images.unsplash.com/photo-1586244439413-bc2288941dda?w=400" },
    { id: 6, brand: "Armani", name: "Luminous Silk Foundation", country: "Italia", price: 64.00, currency: "EUR", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400" },
    { id: 7, brand: "Dolce & Gabbana", name: "Blush of Roses", country: "Italia", price: 45.00, currency: "EUR", image: "https://images.unsplash.com/photo-1515688594390-b649af70d282?w=400" },
    { id: 8, brand: "NARS", name: "Orgasm Blush", country: "USA", price: 30.00, currency: "USD", image: "https://images.unsplash.com/photo-1596704017254-9b121068ec31?w=400" },
    { id: 9, brand: "Urban Decay", name: "Naked Palette", country: "USA", price: 54.00, currency: "USD", image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400" },
    { id: 10, brand: "Benefit", name: "Hoola Bronzer", country: "USA", price: 30.00, currency: "USD", image: "https://images.unsplash.com/photo-1590393226554-0a68e9d4008a?w=400" },
    { id: 11, brand: "Etude House", name: "Dear Darling Lip Tint", country: "Corea", price: 6.50, currency: "USD", image: "https://images.unsplash.com/photo-1614267157481-ca2b81ac6fcc?w=400" },
    { id: 12, brand: "Innisfree", name: "No Sebum Powder", country: "Corea", price: 7.00, currency: "USD", image: "https://images.unsplash.com/photo-1617897903246-719242758050?w=400" },
    { id: 13, brand: "3CE", name: "Velvet Lip Tint", country: "Corea", price: 15.00, currency: "USD", image: "https://images.unsplash.com/photo-1625638880605-7e5dd4623090?w=400" },
    { id: 14, brand: "Shiseido", name: "Synchro Skin Foundation", country: "Japón", price: 47.00, currency: "JPY", image: "https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=400" },
    { id: 15, brand: "Shu Uemura", name: "Cleansing Oil", country: "Japón", price: 69.00, currency: "JPY", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400" },
    { id: 16, brand: "Charlotte Tilbury", name: "Pillow Talk Lipstick", country: "UK", price: 27.00, currency: "GBP", image: "https://images.unsplash.com/photo-1631730486146-f3a3cddfae37?w=400" },
    { id: 17, brand: "Burberry", name: "Fresh Glow Primer", country: "UK", price: 42.00, currency: "GBP", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400" },
    { id: 18, brand: "Bobbi Brown", name: "Corrector Concealer", country: "USA", price: 30.00, currency: "USD", image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400" },
    { id: 19, brand: "YSL", name: "Touche Éclat", country: "Francia", price: 38.00, currency: "EUR", image: "https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=400" },
    { id: 20, brand: "Fenty Beauty", name: "Pro Filt'r Foundation", country: "USA", price: 36.00, currency: "USD", image: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=400" }
];

const quizQuestions = [
    {
        question: "¿Quién fundó la marca MAC Cosmetics?",
        answers: ["Frank Toskan y Frank Angelo", "Estée Lauder", "Tom Ford", "Pat McGrath"],
        correct: 0
    },
    {
        question: "¿En qué país se fundó la marca Lancôme?",
        answers: ["Italia", "Estados Unidos", "Francia", "Suiza"],
        correct: 2
    },
    {
        question: "¿Quién es la fundadora de Fenty Beauty?",
        answers: ["Kylie Jenner", "Rihanna", "Kim Kardashian", "Lady Gaga"],
        correct: 1
    },
    {
        question: "¿Cuál es la marca de maquillaje más antigua?",
        answers: ["Chanel", "Shiseido", "Max Factor", "Rimmel"],
        correct: 1
    },
    {
        question: "¿Quién creó la marca Charlotte Tilbury?",
        answers: ["Charlotte Tilbury", "Charlotte Casiraghi", "Charlotte Gainsbourg", "Charlotte Rampling"],
        correct: 0
    },
    {
        question: "¿De qué país es originaria la marca 3CE?",
        answers: ["Japón", "China", "Corea del Sur", "Tailandia"],
        correct: 2
    },
    {
        question: "¿Qué marca es conocida por su icónico corrector 'Touche Éclat'?",
        answers: ["Dior", "Chanel", "YSL", "Givenchy"],
        correct: 2
    },
    {
        question: "¿Quién fundó la marca de cosméticos Estée Lauder?",
        answers: ["Estée Lauder", "Elizabeth Arden", "Helena Rubinstein", "Max Factor"],
        correct: 0
    },
    {
        question: "¿En qué año se fundó la marca Shiseido?",
        answers: ["1872", "1900", "1920", "1945"],
        correct: 0
    },
    {
        question: "¿Cuál es la marca italiana de lujo conocida por su base 'Luminous Silk'?",
        answers: ["Dolce & Gabbana", "Versace", "Armani", "Gucci"],
        correct: 2
    }
];

let currentUser = null;
let cart = [];
let currentFilter = 'all';
let currentQuestion = 0;
let score = 0;

function init() {
    loadCart();
    setupEventListeners();
    checkLogin();
}

function setupEventListeners() {
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    document.getElementById('showRegister').addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('loginSection').classList.remove('active');
        document.getElementById('registerSection').classList.add('active');
    });
    document.getElementById('showLogin').addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('registerSection').classList.remove('active');
        document.getElementById('loginSection').classList.add('active');
    });
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (users.find(u => u.email === email)) {
        showMessage('Este correo ya está registrado');
        return;
    }

    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    sendPasswordEmail(email, password);
    showMessage('Cuenta creada exitosamente. Revisa tu correo electrónico.');
    
    document.getElementById('registerSection').classList.remove('active');
    document.getElementById('loginSection').classList.add('active');
    document.getElementById('registerForm').reset();
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        showMainContent();
        showMessage(`Bienvenid@, ${user.name}`);
    } else {
        showMessage('Correo o contraseña incorrectos');
    }
}

function sendPasswordEmail(email, password) {
    console.log(`
====================================
CORREO ENVIADO A: ${email}
====================================
Asunto: Tu contraseña de Glamour Beauty Store

Hola,

Tu cuenta ha sido creada exitosamente.

Tu contraseña es: ${password}

Por favor guarda esta información en un lugar seguro.

Bienvenida a Glamour Beauty Store
====================================
    `);
}

function checkLogin() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showMainContent();
    }
}

function showMainContent() {
    document.getElementById('loginSection').classList.remove('active');
    document.getElementById('registerSection').classList.remove('active');
    document.getElementById('mainContent').classList.add('active');
    document.getElementById('userName').textContent = `Hola, ${currentUser.name}`;
    displayProducts();
    updateCartDisplay();
}

function logout() {
    localStorage.removeItem('currentUser');
    currentUser = null;
    document.getElementById('mainContent').classList.remove('active');
    document.getElementById('loginSection').classList.add('active');
    showMessage('Sesión cerrada');
}

function displayProducts() {
    const grid = document.getElementById('productsGrid');
    const filteredProducts = currentFilter === 'all' 
        ? products 
        : products.filter(p => p.country === currentFilter);

    grid.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-brand">${product.brand}</div>
            <div class="product-name">${product.name}</div>
            <div class="product-country"> ${product.country}</div>
            <div class="product-price">${getCurrencySymbol(product.currency)}${product.price.toFixed(2)}</div>
            <button class="add-to-cart" onclick="addToCart(${product.id})">Agregar al Carrito</button>
        </div>
    `).join('');
}

function getCurrencySymbol(currency) {
    const symbols = {
        'USD': '$',
        'EUR': '€',
        'GBP': '£',
        'JPY': '¥'
    };
    return symbols[currency] || '$';
}

function filterByCountry(country) {
    currentFilter = country;
    document.querySelectorAll('.country-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    displayProducts();
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    saveCart();
    updateCartDisplay();
    showMessage(`${product.name} agregado al carrito`);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartDisplay();
    displayCart();
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

function updateCartDisplay() {
    const cartCount = document.getElementById('cartCount');
    if (cart.length > 0) {
        cartCount.textContent = `(${cart.length})`;
    } else {
        cartCount.textContent = '';
    }
}

function displayCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #999; padding: 40px;">Tu carrito está vacío</p>';
        cartTotal.innerHTML = '';
        return;
    }

    cartItems.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <div class="cart-item-info">
                <strong>${item.brand} - ${item.name}</strong><br>
                <span style="color: #ff69b4; font-weight: bold;">${getCurrencySymbol(item.currency)}${item.price.toFixed(2)}</span>
            </div>
            <button onclick="removeFromCart(${index})">Eliminar</button>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotal.innerHTML = `Total: $${total.toFixed(2)} USD`;
}

function clearCart() {
    if (confirm('¿Estás segur@ de vaciar todo el carrito?')) {
        cart = [];
        saveCart();
        updateCartDisplay();
        displayCart();
        showMessage('Carrito vaciado');
    }
}

function showSection(section) {
    document.getElementById('productsSection').style.display = 'none';
    document.getElementById('cartSection').classList.remove('active');
    document.getElementById('gameSection').classList.remove('active');

    if (section === 'products') {
        document.getElementById('productsSection').style.display = 'block';
    } else if (section === 'cart') {
        document.getElementById('cartSection').classList.add('active');
        displayCart();
    } else if (section === 'game') {
        document.getElementById('gameSection').classList.add('active');
        if (currentQuestion === 0) {
            displayQuestion();
        }
    }
}

function displayQuestion() {
    const gameContent = document.getElementById('gameContent');
    
    if (currentQuestion >= quizQuestions.length) {
        gameContent.innerHTML = `
            <div class="question-card">
                <h3 style="color: #ff69b4;">¡Juego Terminado!</h3>
                <p style="font-size: 20px; margin-top: 20px;">Tu puntuación final: ${score} de ${quizQuestions.length}</p>
                <p style="margin-top: 10px;">${getScoreMessage()}</p>
            </div>
        `;
        return;
    }

    const question = quizQuestions[currentQuestion];
    gameContent.innerHTML = `
        <div class="question-card">
            <div class="question">Pregunta ${currentQuestion + 1} de ${quizQuestions.length}</div>
            <h3 style="color: #333; margin: 20px 0;">${question.question}</h3>
            <div class="answers">
                ${question.answers.map((answer, index) => `
                    <button class="answer-btn" onclick="checkAnswer(${index})">${answer}</button>
                `).join('')}
            </div>
        </div>
    `;
}

function checkAnswer(selectedIndex) {
    const question = quizQuestions[currentQuestion];
    const buttons = document.querySelectorAll('.answer-btn');
    
    buttons.forEach(btn => btn.style.pointerEvents = 'none');
    
    if (selectedIndex === question.correct) {
        buttons[selectedIndex].classList.add('correct');
        score++;
        document.getElementById('score').textContent = score;
        showMessage('Correcto ');
    } else {
        buttons[selectedIndex].classList.add('incorrect');
        buttons[question.correct].classList.add('correct');
        showMessage('Incorrecto. La respuesta correcta se muestra en color verde.');
    }

    setTimeout(() => {
        currentQuestion++;
        displayQuestion();
    }, 2000);
}

function getScoreMessage() {
    const percentage = (score / quizQuestions.length) * 100;
    if (percentage === 100) return 'Perfecta, Sos un@ experta en marcas de maquillaje ';
    if (percentage >= 70) return 'Muy bien, Conoces bastante sobre maquillaje ';
    if (percentage >= 50) return 'Buen trabajo, Sigue aprendiendo sobre estas marcas ';
    return 'Sigue practicando, podes mejorar ';
}

function restartGame() {
    currentQuestion = 0;
    score = 0;
    document.getElementById('score').textContent = score;
    displayQuestion();
}

function showMessage(text) {
    const existing = document.querySelector('.message');
    if (existing) existing.remove();

    const message = document.createElement('div');
    message.className = 'message';
    message.textContent = text;
    document.body.appendChild(message);

    setTimeout(() => {
        message.remove();
    }, 3000);
}

init();
