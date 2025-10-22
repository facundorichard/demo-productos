let tableContent = '';
let totalProducts = [];

const goToProductsDetails = (productId) => {
    const selectedProduct = totalProducts.find(product => product.id === productId);
    if (selectedProduct) {
        // Guardar producto en localStorage
        localStorage.setItem('selectedProduct', JSON.stringify(selectedProduct));
        // Abrir la página de detalle
        window.location.href = 'product-details.html';
    }
};

fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(products => {
    totalProducts = products;
    products.forEach(product => {
      tableContent += `
        <tr>
          <td>${product.title}</td>
          <td>$${product.price}</td>
          <td>
            <img 
              src="${product.image}" 
              alt="${product.title}" 
              class="product-img"
              onclick="goToProductsDetails(${product.id})"
              style="cursor:pointer;"
            >
          </td>
        </tr>`;
    });

    document.getElementById('productsTable').innerHTML = tableContent;
  })
  .catch(error => console.error('Error al obtener productos:', error));

