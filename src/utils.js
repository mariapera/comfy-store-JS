const allProductsUrl = 'https://www.course-api.com/javascript-store-products'
// temporary single product
// 'https://course-api.com/javascript-store-single-product?id=rec43w3ipXvP28vog'
const singleProductUrl =
	'https://www.course-api.com/javascript-store-single-product'

const getElement = selection => {
	const element = document.querySelector(selection)
	if (element) return element
	throw new Error(`Please check "${selection}" selector, no such element exist`)
}

const formatPrice = price => {
	const formattedPrice = new Intl.NumberFormat('en-US', {
		style: 'currency',
		currency: 'USD',
	}).format((price / 100).toFixed(2))
  return formattedPrice
}

const getStorageItem = (name) => {
	return JSON.parse(localStorage.getItem(name)) || []
}
const setStorageItem = (name, items) => {
	localStorage.setItem(name, JSON.stringify(items))
}

export {
	allProductsUrl,
	singleProductUrl,
	getElement,
	formatPrice,
	getStorageItem,
	setStorageItem,
}
