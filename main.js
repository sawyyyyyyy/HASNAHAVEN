
const filterButtons = document.querySelectorAll('button[data-filter]');
const allProductCards = document.querySelectorAll(' .product-card');
const availablecontainer=document.querySelector('.available-Container')

 

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.getAttribute('data-filter');

    allProductCards.forEach(product => {
      const category = product.getAttribute('data-category');

      if (filter === 'all' || category === filter) {
        product.style.display = 'block';
      } else {
        product.style.display = 'none';
      }
    });
  });
});


