// import
import {
	getStorageItem,
	setStorageItem,
	formatPrice,
	getElement,
} from '../utils.js'
import { openCart } from './toggleCart.js'
import { findProduct, setupStore } from '../store.js'
import addToCartDOM from './addToCartDOM.js'

const cartItemsDOM = getElement('.cart-items')
const cartItemCountDOM = getElement('.cart-item-count')
const cartTotalDOM = getElement('.cart-total')

// set cart
let cart = getStorageItem('cart')

export const addToCart = id => {
	const item = cart.find(cartItem => cartItem.id === id)

	if (!item) {
		let product = findProduct(id)
		// add amount to product
		product = { ...product, amount: 1 }
		// update cart
		cart = [...cart, product]
		// add item to the DOM
		addToCartDOM(product)
	} else {
		// update amount
		const amount = increaseAmount(id)
		const items = [...cartItemsDOM.querySelectorAll('.cart-item-amount')]
		const newAmount = items.find(cartItem => cartItem.dataset.id === id)
		newAmount.textContent = amount
	}
	// add one to the cart item count
	displayCartItemCount()

	// display cart totals
	displayCartTotal()

	// set cart in local storage
	setStorageItem('cart', cart)
	openCart()
}

function increaseAmount(id) {
	let newAmount
	cart = cart.map(cartItem => {
		if (cartItem.id === id) {
			newAmount = cartItem.amount + 1
			cartItem = { ...cartItem, amount: newAmount }
		}
		return cartItem
	})
	return newAmount
}

function decreaseAmount(id) {
	let newAmount
	cart = cart.map(cartItem => {
		if (cartItem.id === id) {
			newAmount = cartItem.amount - 1
			cartItem = { ...cartItem, amount: newAmount }
		}
		return cartItem
	})
	return newAmount
}

function displayCartItemCount() {
	const cartItemCount = cart.reduce((total, cartItem) => {
		return (total += cartItem.amount)
	}, 0)
	cartItemCountDOM.textContent = cartItemCount
}

function displayCartTotal() {
	const cartTotal = cart.reduce((total, cartItem) => {
		return (total += cartItem.amount * cartItem.price)
	}, 0)
	cartTotalDOM.textContent = `Total : ${formatPrice(cartTotal)}`
}

function displayCartItemsDOM() {
	cart.forEach(cartItem => addToCartDOM(cartItem))
}

function removeCartItem(id) {
	cart = cart.filter(cartItem => cartItem.id !== id)
}

function setupCartFunctionality() {
	cartItemsDOM.addEventListener('click', e => {
		const element = e.target
		const elementID = e.target.dataset.id
		const parent = e.target.parentElement
		const parentID = e.target.parentElement.dataset.id

		// remove cart item
		if (element.classList.contains('cart-item-remove-btn')) {
			removeCartItem(elementID)
			parent.parentElement.remove()
		}

		// increase item count
		if (parent.classList.contains('cart-item-increase-btn')) {
			const newAmount = increaseAmount(parentID)
			parent.nextElementSibling.textContent = newAmount
		}

		// decrease item count
		if (parent.classList.contains('cart-item-decrease-btn')) {
			const newAmount = decreaseAmount(parentID)
			if (newAmount === 0) {
				removeCartItem(parentID)
				parent.parentElement.parentElement.remove()
			} else {
				parent.previousElementSibling.textContent = newAmount
			}
		}

		// display amount of cart items
		displayCartItemCount()
		// display total
		displayCartTotal()
		// setup local storage
		setStorageItem('cart', cart)
	})
}

const init = () => {
	// display amount of cart items
	displayCartItemCount()
	// display cart items
	displayCartItemsDOM()
	// display total
	displayCartTotal()
	// setup cart functionality
	setupCartFunctionality()
}

init()
