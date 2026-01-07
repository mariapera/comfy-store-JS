import { allProductsUrl } from './utils.js'

const fetchProducts = async () => {
	try {
		const result = await fetch(allProductsUrl)
		if (result.ok) return result.json()
	} catch (error) {
		console.error(error)
	}
}

export default fetchProducts
