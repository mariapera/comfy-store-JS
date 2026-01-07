import {store} from "../store.js";
import displayProducts from "../displayProducts.js";
import { getElement } from "../utils.js";

const setupCompanyFilter = () => {
    const companiesFilter = getElement('.companies-filter')
    const productsContainer = getElement('.products-container')

    companiesFilter.addEventListener('click', (e) => {
        if(e.target.classList.contains('company-filter-btn')) {
            if(e.target.textContent.toLowerCase() === 'all') {
                displayProducts(store, productsContainer) 
            } else {
                const products = store.filter(product => product.company.toLowerCase() === e.target.textContent.toLowerCase())
                displayProducts(products, productsContainer)
            }
        }
    })
}

export default setupCompanyFilter