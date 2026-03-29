class ProductProperties {
    constructor(name, price, quantity) {
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }

    // Calculate total value
    getTotalValue() {
        return this.price * this.quantity;
    }

    // Display product info
    toString() {
        return `Product: ${this.name}, Price: $${this.price}, Quantity: ${this.quantity}`;
    }

    // Static discount method
    static applyDiscount(products, discount) {
        products.forEach(product => {
            product.price = product.price * (1 - discount);
        });
    }
}

// PerishableProduct Class
class PerishableProduct extends ProductProperties {
    constructor(name, price, quantity, expirationDate) {
        super(name, price, quantity);
        this.expirationDate = expirationDate;
    }

    toString() {
        return `${super.toString()}, Expiration Date: ${this.expirationDate}`;
    }
}

// Store Class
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

// Create Products
const product1 = new ProductProperties("SpiderMan Toy", 1500, 3);
const product2 = new ProductProperties("iPhone", 300, 3);
const product3 = new ProductProperties("Apple", 2, 10);

const product4 = new PerishableProduct("Milk", 3, 5, "2024-12-31");
const product5 = new PerishableProduct("Cheese", 4, 15, "2024-11-15");

// Test Individual Products
console.log(`${product1.name} Total Price: $${product1.getTotalValue()}`);
console.log(`${product2.name} Total Price: $${product2.getTotalValue()}`);

console.log(product3.toString());
console.log(product4.toString());

// Store Usage
const store = new Store();

store.addProduct(product1);
store.addProduct(product2);
store.addProduct(product3);
store.addProduct(product4);
store.addProduct(product5);


// BEFORE discount
console.log("Before Discount:", store.getInventoryValue());

// Apply discount
ProductProperties.applyDiscount(store.inventory, 0.15);

// AFTER discount
console.log("After Discount:", store.getInventoryValue());

// Find product
const found = store.findProductByName("Milk");

if (found) {
    console.log("Found Product:");
    console.log(found.toString());
} else {
    console.log("Product not found.");
}