# Comfy Store

## Project Description

Comfy Store is a modern e-commerce website for furniture, built using pure JavaScript, HTML, and CSS. The application offers product browsing, cart functionality, filtering, and responsive design.

### Main Features:
- **Product Browsing**: Displaying featured products on the homepage
- **Shopping Cart**: Adding, removing, and managing products in the cart
- **Responsive Design**: The site adapts to different devices
- **Navigation**: Easy navigation between pages (Home, Products, About)
- **Sidebar and Modal**: Dynamic side menu and cart

## Technologies
- **HTML5**: Page structure
- **CSS3**: Styling and responsiveness
- **JavaScript (ES6+)**: Application logic, data fetching, state management
- **Font Awesome**: Icons

## How to Run
1. Clone the repository:
   ```
   git clone https://github.com/mariapera/comfy-store-JS.git
   ```
2. Open the `index.html` file in a web browser.

## Project Structure
```
comfy-store/
├── index.html          # Homepage
├── products.html       # Products page
├── about.html          # About page
├── styles.css          # Main CSS styles
├── index.js            # Main JavaScript file
├── src/                # Source code
│   ├── cart/           # Cart functionality
│   ├── filters/        # Product filters
│   ├── pages/          # Page logic
│   ├── displayProducts.js
│   ├── fetchProducts.js
│   ├── store.js
│   ├── toggleSidebar.js
│   └── utils.js
└── images/             # Images and logo
```

## API
The application fetches product data from an external API (check `fetchProducts.js` for details).

## Webpage

You can visit my app [here](https://comfy-store-js-web.netlify.app).

## Screenshots

![Comfy Store Homepage](images/comfy_JS-1.png)
![Comfy Store Products](images/comfy_JS-2.png)
![Comfy Store About and Cart](images/comfy_JS-3.png)

