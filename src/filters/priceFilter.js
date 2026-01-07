import { store } from "../store.js"
import { getElement } from "../utils.js"
import displayProducts from "../displayProducts.js";

const setupPriceFilter = () => {
    const productsContainer = getElement('.products-container')
     const priceForm = getElement('.price-form')
     const priceInput = getElement('.price-input')

let maxValue = store.map(product => product.price/100)
maxValue = Math.ceil(Math.max(...maxValue))

     priceInput.min = 0
     priceInput.max = maxValue
     priceInput.value = maxValue

     priceForm.addEventListener('input', (e) => {
        const price = getElement('.price')
        price.textContent = `$${e.target.value}`
        const products = store.filter(product => parseInt(product.price/100) <= Number(e.target.value))

        if(products.length) {
            displayProducts(products, productsContainer)
        } else {
            productsContainer.innerHTML = `<h2 class='product-error'>Not found, such products</h2>`
        }    
     })
}

export default setupPriceFilter