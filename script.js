function showPage(pageId) {
    const pages = document.querySelectorAll('.page-section');
    pages.forEach(page => {
        page.classList.add('hidden');
        page.classList.remove('active-page', 'slide-in');
    });

    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });

    const selectedPage = document.getElementById(pageId);
    selectedPage.classList.remove('hidden');
    
    setTimeout(() => {
        selectedPage.classList.add('active-page', 'slide-in');
    }, 10);

    document.getElementById(`nav-${pageId}`).classList.add('active');
}

function filterProjects(category) {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active-filter'));
    event.target.classList.add('active-filter');

    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
            card.style.animation = 'slideUpFade 0.4s ease forwards';
        } else {
            card.style.display = 'none';
        }
    });
}