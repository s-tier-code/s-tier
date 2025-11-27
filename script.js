var cartCount = 0;
var cartItems = [];

var straps = [
    { id: 1, name: 'Professional Leather Straps', price: 29.99, img: '', badge: 'BESTSELLER', category: 'Lifting Equipment' },
    { id: 2, name: 'Cotton Wrist Wraps', price: 19.99, img: '', badge: '', category: 'Lifting Equipment' },
    { id: 3, name: 'Olympic Lifting Straps', price: 34.99, img: '', badge: 'NEW', category: 'Lifting Equipment' },
    { id: 4, name: 'Premium Deadlift Straps', price: 39.99, img: '', badge: '', category: 'Lifting Equipment' }
];

var apparel = [
    { id: 5, name: 'Performance Tank Top', price: 34.99, img: '', badge: 'BESTSELLER', category: 'Athletic Wear' },
    { id: 6, name: 'Compression Shorts', price: 44.99, img: '', badge: '', category: 'Athletic Wear' },
    { id: 7, name: 'Training Joggers', price: 54.99, img: '', badge: 'NEW', category: 'Athletic Wear' },
    { id: 8, name: 'Fitted Training Shirt', price: 39.99, img: '', badge: '', category: 'Athletic Wear' }
];

var allProducts = straps.concat(apparel);

function createProduct(product, category) {
    var badge = product.badge ? '<div class="product-badge">' + product.badge + '</div>' : '';
    return '<div class="product">' +
        '<div class="product-image">' +
        badge +
        '<img src="' + product.img + '" alt="' + product.name + '">' +
        '</div>' +
        '<div class="product-info">' +
        '<div class="product-category">' + category + '</div>' +
        '<div class="product-name">' + product.name + '</div>' +
        '<div class="product-price">$' + product.price.toFixed(2) + '</div>' +
        '<button class="product-btn" onclick="addToCart(' + product.id + ')">ADD TO CART</button>' +
        '</div>' +
        '</div>';
}

function addToCart(productId) {
    var product = allProducts.find(function (p) { return p.id === productId; });
    if (product) {
        cartItems.push(product);
        cartCount++;
        updateCartUI();
    }
}

function removeFromCart(index) {
    cartItems.splice(index, 1);
    cartCount--;
    updateCartUI();
}

function updateCartUI() {
    var badge = document.getElementById('cartBadge');
    badge.textContent = cartCount;
    badge.style.display = cartCount > 0 ? 'flex' : 'none';

    var container = document.getElementById('cartItemsContainer');
    var footer = document.getElementById('cartFooter');

    if (cartItems.length === 0) {
        container.innerHTML = '<div class="cart-empty"><i class="fa-solid fa-cart-shopping"></i><p>Your cart is empty</p></div>';
        footer.style.display = 'none';
    } else {
        var itemsHTML = '';
        var total = 0;

        cartItems.forEach(function (item, index) {
            total += item.price;
            itemsHTML += '<div class="cart-item">' +
                '<img src="' + item.img + '" alt="' + item.name + '" class="cart-item-image">' +
                '<div class="cart-item-info">' +
                '<div class="cart-item-name">' + item.name + '</div>' +
                '<div class="cart-item-category">' + item.category + '</div>' +
                '<div class="cart-item-price">$' + item.price.toFixed(2) + '</div>' +
                '</div>' +
                '<button class="cart-item-remove" onclick="removeFromCart(' + index + ')"><i class="fa-solid fa-trash"></i></button>' +
                '</div>';
        });

        container.innerHTML = itemsHTML;
        document.getElementById('cartTotal').textContent = '$' + total.toFixed(2);
        footer.style.display = 'block';
    }
}

function showCart() {
    document.querySelector('.cart-modal').classList.add('active');
    document.querySelector('.cart-overlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    document.querySelector('.cart-modal').classList.remove('active');
    document.querySelector('.cart-overlay').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Generate products
var strapsHTML = '';
for (var i = 0; i < straps.length; i++) {
    strapsHTML += createProduct(straps[i], 'Lifting Equipment');
}
document.getElementById('strapsGrid').innerHTML = strapsHTML;

var apparelHTML = '';
for (var i = 0; i < apparel.length; i++) {
    apparelHTML += createProduct(apparel[i], 'Athletic Wear');
}
document.getElementById('apparelGrid').innerHTML = apparelHTML;

// Scroll Animation
function animateOnScroll() {
    var sections = document.querySelectorAll('.section, .dark-section');

    sections.forEach(function (section) {
        var sectionTop = section.getBoundingClientRect().top;
        var windowHeight = window.innerHeight;

        if (sectionTop < windowHeight * 0.85) {
            section.classList.add('animate');
        }
    });
}

window.addEventListener('load', animateOnScroll);
window.addEventListener('scroll', animateOnScroll);

// Custom Slow Motion Scroll
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        var targetId = this.getAttribute('href');
        var targetElement = document.querySelector(targetId);

        if (targetElement) {
            var targetPosition = targetElement.offsetTop - 80;
            var startPosition = window.pageYOffset;
            var distance = targetPosition - startPosition;
            var duration = 1400;
            var start = null;

            function animation(currentTime) {
                if (start === null) start = currentTime;
                var timeElapsed = currentTime - start;
                var run = ease(timeElapsed, startPosition, distance, duration);
                window.scrollTo(0, run);
                if (timeElapsed < duration) requestAnimationFrame(animation);
            }

            function ease(t, b, c, d) {
                t /= d / 2;
                if (t < 1) return c / 2 * t * t + b;
                t--;
                return -c / 2 * (t * (t - 2) - 1) + b;
            }

            requestAnimationFrame(animation);
        }
    });
});