// Obtener el producto guardado en localStorage
const selectedProduct = JSON.parse(localStorage.getItem('selectedProduct'));

if (selectedProduct) {
    document.getElementById('productTitle').textContent = selectedProduct.title;
    document.getElementById('productImage').src = selectedProduct.image;
    document.getElementById('productImage').alt = selectedProduct.title;
    document.getElementById('productPrice').textContent = `$${selectedProduct.price}`;
    document.getElementById('productDescription').textContent = selectedProduct.description;
} else {
    document.body.innerHTML = '<p>Producto no encontrado.</p>';
}

// Función para volver a la página principal
function goBack() {
    window.location.href = 'index.html';
}
