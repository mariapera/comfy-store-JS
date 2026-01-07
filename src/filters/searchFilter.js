import { getElement } from '../utils.js'
import { store } from '../store.js'
import displayProducts from '../displayProducts.js'

const setupSearchFilter = () => {
	const searchForm = getElement('.search-form')
	const productsContainer = getElement('.products-container')
	searchForm.addEventListener('keyup', e => {
		const value = e.target.value
        if(value.trim() !== '') {
            const products = store.filter(product => 
                product.name.startsWith(value)
            )
            if (products.length) {
                displayProducts(products, productsContainer)
            } else {
                productsContainer.innerHTML = `<h2 class='product-error'>Not found, such product</h2>`
            }    
        } else {
            displayProducts(store, productsContainer)
        }
		
	})
}

export default setupSearchFilter
