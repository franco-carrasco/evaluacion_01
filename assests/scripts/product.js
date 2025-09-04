const addToCart = () => {
    alert("Esta funcion servira para mas a futuro");
}

const renderProductDetail = () => {
    initPage();

    const params = new URLSearchParams(window.location.search);

    const productId = parseInt(params.get("id"));

    const productDetail = document.getElementById("product-detail-main");

    const currentProduct = products.find((p) => p.id === productId);

    const productDetailChild = `
    <section class="product-detail">
      <div class="product-image">
        <img src="${currentProduct.image}" alt="${currentProduct.name}">
      </div>
      <div class="product-info">
        <h2>${currentProduct.name}</h2>
        <p class="category">Categoría: ${currentProduct.category}</p>
                 <p class="description">
           ${currentProduct.description}
         </p>
        <p class="price">$${currentProduct.price.toLocaleString()}</p>
        <button class="btn-buy" onclick="addToCart()">Añadir al carrito</button>
      </div>
    </section>
    `;

    productDetail.innerHTML = productDetailChild;
};

document.addEventListener('DOMContentLoaded', renderProductDetail);
