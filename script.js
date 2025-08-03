const products = [
      { id: 1, name: "Headphones", image: "https://plus.unsplash.com/premium_photo-1679513691474-73102089c117?q=80&w=2013&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", price: 49 },
      { id: 2, name: "Smart Watch", image: "https://images.unsplash.com/photo-1632794716789-42d9995fb5b6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", price: 99 },
      { id: 3, name: "Shoes", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", price: 69 },
      { id: 4, name: "Sunglasses", image: "https://images.unsplash.com/photo-1502767089025-6572583495f9?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", price: 25 },
      { id: 5, name: "Backpack", image: "https://images.unsplash.com/photo-1509762774605-f07235a08f1f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", price: 59 },
      { id: 6, name: "Laptop", image: "https://plus.unsplash.com/premium_photo-1681666713677-8bd559bef6bb?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", price: 899 },
      { id: 7, name: "Camera", image: "https://images.unsplash.com/photo-1500370564600-3d53413ff1e3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", price: 499 },
      { id: 8, name: "Gaming Mouse", image: "https://images.unsplash.com/photo-1613141412501-9012977f1969?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", price: 39 },
      { id: 9, name: "Wireless Keyboard", image: "https://images.unsplash.com/photo-1694405145070-e58cc29771fa?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", price: 45 },
      { id: 10, name: "Bluetooth Speaker", image: "https://images.unsplash.com/photo-1611583621951-e7e1547f6801?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", price: 85 },
      { id: 11, name: "Fitness Tracker", image: "https://images.unsplash.com/photo-1620213391117-0d169a917221?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", price: 69 },
      { id: 12, name: "Tablet", image: "https://images.unsplash.com/photo-1623126908029-58cb08a2b272?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHRhYmxldHxlbnwwfHwwfHx8MA%3D%3D", price: 299 },
      { id: 13, name: "Power Bank", image: "https://images.unsplash.com/photo-1736516434209-51ece1006788?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", price: 35 },
      { id: 14, name: "Tripod", image: "https://images.unsplash.com/photo-1573385233252-2293057a4e3c?q=80&w=1131&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", price: 49 },
      { id: 15, name: "LED Monitor", image: "https://plus.unsplash.com/premium_photo-1680721575881-6fad8bf84f51?q=80&w=1136&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", price: 199 }
    ];

    function renderProducts() {
      const container = document.getElementById('products');
      container.innerHTML = '';
      products.forEach(prod => {
        container.innerHTML += `
          <div class="product">
            <img src="${prod.image}?w=400" alt="${prod.name}" />
            <h3>${prod.name}</h3>
            <p>$${prod.price}</p>
            <button onclick="addToCart(${prod.id})">Add to Cart</button>
          </div>`;
      });
    }

    function addToCart(id) {
      const item = products.find(p => p.id === id);
      let cart = JSON.parse(localStorage.getItem('cart')) || [];
      if (!cart.some(p => p.id === id)) {
        cart.push(item);
        localStorage.setItem('cart', JSON.stringify(cart));
        showPopup(item.name + " added to cart!");
      } else {
        showPopup("Item already in cart!");
      }
    }

    function showPopup(message) {
      document.getElementById('popup-msg').innerText = message;
      document.getElementById('popup').style.display = 'block';
      document.getElementById('overlay').style.display = 'block';
    }

    function closePopup() {
      document.getElementById('popup').style.display = 'none';
      document.getElementById('overlay').style.display = 'none';
    }

    function scrollToSection(id) {
      document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
    }

    renderProducts();