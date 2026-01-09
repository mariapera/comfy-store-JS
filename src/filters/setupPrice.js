import { getElement } from '../utils.js'
import display from '../displayProducts.js'

const setupPrice = store => {
	const priceForm = getElement('.price-form')
	const priceInput = getElement('.price-input')
	const priceValue = getElement('.price-value')

	const maxPriceArr = store.map(product => product.price)
	let maxPrice = Math.max(...maxPriceArr)
	maxPrice = Math.ceil(maxPrice / 100)
    
	// setup filter
	priceInput.min = '0'
	priceInput.max = maxPrice
	priceInput.value = maxPrice
	priceValue.textContent = `Value: $${maxPrice}`

	priceForm.addEventListener('input', e => {
		const elementValue = parseInt(e.target.value)
		priceValue.textContent = `Value: $${elementValue}`
		const newStore = store.filter(
			product => product.price / 100 <= elementValue
		)
		if (newStore.length) {
			display(newStore, getElement('.products-container'), true)
		} else {
			const productsContainer = getElement('.products-container')
			productsContainer.innerHTML = `<h3 class='filter-error'>Sorry, no products matched your search</h3>`
		}
	})
}

export default setupPrice
