// Menüyü aç/kapat
function toggleMenu() {
    const menu = document.getElementById('menu');
    const menuToggle = document.querySelector('.menu-toggle');
    menu.classList.toggle('active');
    menuToggle.classList.toggle('active');
}

// Alt menüyü aç/kapat (mobilde)
function toggleSubmenu(event, index) {
    if (window.innerWidth <= 768) {
        event.preventDefault();
        const submenus = document.querySelectorAll('.submenu');
        submenus[index].classList.toggle('active');
    }
}

// Menüyü kapat (link tıklandığında)
function closeMenu() {
    const menu = document.getElementById('menu');
    const menuToggle = document.querySelector('.menu-toggle');
    const submenus = document.querySelectorAll('.submenu');
    
    menu.classList.remove('active');
    menuToggle.classList.remove('active');
    
    // Tüm alt menüleri kapat
    submenus.forEach(submenu => {
        submenu.classList.remove('active');
    });
}

// Menü dışına tıklandığında kapat
document.addEventListener('click', function(event) {
    const menu = document.getElementById('menu');
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');
    
    if (!nav.contains(event.target) && menu.classList.contains('active')) {
        closeMenu();
    }
});
