import { getElement } from '../utils.js'
import display from '../displayProducts.js'

const setupCompanies = store => {
	const companiesDOM = getElement('.companies')
	const companies = ['all', ...new Set(store.map(product => product.company))]

	companiesDOM.innerHTML = companies
		.map(company => `<button class="company-btn">${company}</button>`)
		.join('')

	companiesDOM.addEventListener('click', e => {
		const companyBtn = e.target
		if (companyBtn.classList.contains('company-btn')) {
            let newStore = []
			if (companyBtn.textContent.toLowerCase() === 'all') {
				
                newStore = [...store]
			} else {
				newStore = store.filter(
					product =>
						product.company.toLowerCase() ===
						companyBtn.textContent.toLowerCase()
				)
				
			}
            display(newStore, getElement('.products-container'), true)
		}
	})
}

export default setupCompanies
