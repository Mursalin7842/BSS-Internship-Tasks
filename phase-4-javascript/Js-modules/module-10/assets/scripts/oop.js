class Product{
//    title = 'Default';  // Fields
//    imageUrl;
//    description;
//    price;

    constructor(title, image, desc, price){
        this.title = title;    // Properties when using properties we override fields so fields can be removed
        this.imageUrl = image;
        this.description = desc;
        this.price = price;
    }
}

class ShoppingCart{
    items =[];

    set cartItems(value){
        this.items = value;
        this.totalOutput.innerHTML = `<h2>Total: \$${this.totalAmount.toFixed(2)}</h2>`;
    }

    get totalAmount(){
        const sum = this.items.reduce((previousValue, currentItem)=>{
            return previousValue + currentItem.price;
        }, 0);

        return sum;
    }

    addProduct(product){
        const updatedItems = [...this.items];
        updatedItems.push(product);
        this.cartItems = updatedItems;
        
    }

    render(){
        const cartEl = document.createElement('section');

        cartEl.innerHTML = `
            <h2>Total: \$${0}</h2>
            <button>Order Now!</button>
        `;

        cartEl.className = 'cart';
        this.totalOutput = cartEl.querySelector('h2');
        return cartEl;
    }
}


class ProductItem {
    constructor(product){
        this.product = product;
    }

    addToCart(){
        console.log('Product added to cart');
        console.log(this.product);
        App.addProductToCart(this.product);
    }

    render(){
        const productElement = document.createElement('li');

        productElement.className = 'product-item';

        productElement.innerHTML = `
        <div>
            <img src = "${this.product.imageUrl}" alt = "${this.product.title}">
            <div class = "product-item__content">
                <h2> ${this.product.title}</h2>
                <h3>\$${this.product.price}</h3>
                <p>${this.product.description}</p>
                <button>Add to Cart</button>
            </div>
        </div>
        `;
        const addCartButton = productElement.querySelector('button');

        addCartButton.addEventListener('click', this.addToCart.bind(this));
        return productElement;
    }
}

class ProductList {
    products = [
        new Product(
            "A Pillow",
            "https://englishbedlinenco.com/wp-content/uploads/2021/10/pillow-sleep-well.jpg",
            "A soft pillow!",
            19.99
        ),

        new Product(
            "A Carpet",
            "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Wollteppich_1.jpg/250px-Wollteppich_1.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail",
            "A carpet which you might like - or not.",
            89.99
        )
    ];

    render(){
        
        const productList = document.createElement('ul');

        productList.className = 'product-list';

        for(const eachProduct of this.products){

            const productItem = new ProductItem(eachProduct);
            
            const productElement = productItem.render();

            productList.append(productElement);

        }

        return productList;
    }
}

class Shop {
    render(){
        const renderProducts = document.getElementById("app");
        this.cart = new ShoppingCart();
        const cartElement = this.cart.render();
        const productList = new ProductList();
        const productListElement = productList.render();


        renderProducts.append(productListElement);
        renderProducts.append(cartElement);
    }
}

class App{
    static init(){
        const shop = new Shop();
        shop.render();
        this.cart = shop.cart;
    }

    static addProductToCart(product){
        this.cart.addProduct(product);
    }
}

App.init();