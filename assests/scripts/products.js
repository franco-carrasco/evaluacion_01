const main = () => {
    initPage();
    
    const productsGrid = document.getElementById("products-grid");
    
    let productsGridChildren = "";

    products.forEach((product) => {
        productsGridChildren += getProductHtml(product);
    });

    productsGrid.innerHTML = productsGridChildren;
};

document.addEventListener('DOMContentLoaded', main);
