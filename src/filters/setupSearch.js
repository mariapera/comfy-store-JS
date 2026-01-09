import { getElement } from '../utils.js'
import display from '../displayProducts.js'

const setupSearch = store => {
	const searchForm = getElement('.search-form')
	const searchInput = getElement('.search-input')

	searchForm.addEventListener('keyup', () => {
		const searchValue = searchInput.value.toLowerCase().trim()

		if (searchValue) {
			const newStore = store.filter(product =>
				product.name.toLowerCase().startsWith(searchValue)
			)
			if (newStore.length) {
				display(newStore, getElement('.products-container'), true)
			} else {
				const productContainer = getElement('.products-container')
				productContainer.innerHTML = `<h3 class='filter-error'>Sorry, no products matched your search</h3>`
			}
		} else {
			display(store, getElement('.products-container'), true)
		}
	})
}

export default setupSearch
