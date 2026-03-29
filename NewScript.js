// Utility function to show output on page
function print(message) {
    const outputDiv = document.getElementById("output");
    outputDiv.innerHTML += message + "<br>";
}

// Test connection
print("JS is connected");

class ProductProperties {
    constructor(name, price, quantity) {
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }

    getTotalValue() {
        return this.price * this.quantity;
    }

    toString() {
        return `Product: ${this.name}, Price: $${this.price}, Quantity: ${this.quantity}`;
    }

    static applyDiscount(products, discount) {
        products.forEach(product => {
            product.price = product.price * (1 - discount);
        });
    }
}

class PerishableProduct extends ProductProperties {
    constructor(name, price, quantity, expirationDate) {
        super(name, price, quantity);
        this.expirationDate = expirationDate;
    }

    toString() {
        return `${super.toString()}, Expiration Date: ${this.expirationDate}`;
    }
}

class Store {
    constructor() {
        this.inventory = [];
    }

    addProduct(product) {
        this.inventory.push(product);
    }

    getInventoryValue() {
        return this.inventory.reduce((total, product) => {
            return total + product.getTotalValue();
        }, 0);
    }

    findProductByName(name) {
        return this.inventory.find(p => p.name === name) || null;
    }
}

// Create products
const product1 = new ProductProperties("SpiderMan Toy", 1500, 3);
const product2 = new ProductProperties("iPhone", 300, 3);
const product3 = new ProductProperties("Apple", 2, 10);

const product4 = new PerishableProduct("Milk", 3, 5, "2024-12-31");
const product5 = new PerishableProduct("Cheese", 4, 15, "2024-11-15");

// Test individual products
print(`${product1.name} Total Price: $${product1.getTotalValue()}`);
print(`${product2.name} Total Price: $${product2.getTotalValue()}`);
print(product3.toString());
print(product4.toString());

// Store usage
const store = new Store();

store.addProduct(product1);
store.addProduct(product2);
store.addProduct(product3);
store.addProduct(product4);
store.addProduct(product5);

print("<strong>Before Discount:</strong> $" + store.getInventoryValue());

// Apply discount
ProductProperties.applyDiscount(store.inventory, 0.15);

print("<strong>After Discount:</strong> $" + store.getInventoryValue());

// Find product
const found = store.findProductByName("Milk");
if (found) {
    print("<strong>Found Product:</strong>");
    print(found.toString());
} else {
    print("Product not found.");
}