document.querySelectorAll('.filter-btn').forEach(button => {
    button.addEventListener('click', () => {
        
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filter = button.getAttribute('data-filter');
        const items = document.querySelectorAll('.menu-item');

        items.forEach(item => {
            if (filter === 'todos' || item.getAttribute('data-category') === filter) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});