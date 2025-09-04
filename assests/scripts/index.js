const main = () => {
    initPage();

    const productsGrid = document.getElementById("highlighted-products-grid");

    let productsGridChildren = "";

    products.slice(0, 3).forEach((product) => {
        productsGridChildren += getProductHtml(product);
    });

    productsGrid.innerHTML = productsGridChildren;
}

document.addEventListener('DOMContentLoaded', main);
