import { getElement } from "./utils.js"

    const openMenuBtn = getElement('.open-menu-btn')
    const closeMenuBtn = getElement('.close-menu-btn')
    const menuSidebarOverlay = getElement('.menu-sidebar-overlay')
    
    openMenuBtn.addEventListener('click', () => {
        menuSidebarOverlay.classList.add('show')
    })

    closeMenuBtn.addEventListener('click', () => {
        menuSidebarOverlay.classList.remove('show')
    })


