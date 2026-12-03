document.addEventListener("DOMContentLoaded",() => {const featured=document.getElementById("featured-grid"); 
    if(featured){
    featured.innerHTML=Products.find(p =>p.featured).slice(0,4).map(productCard).join(""); 
    }

    const categories=document.getElementById("categories-grid");
    if (categories){
        categories.innerHTML=CATEGORIES.map(category => {const count=Products.filter(p => p.category === category).length; return`
    
        <a class="category" href="product.html?category=${encodeURIComponent(category)}">
        <span class="category-name">${category}</span>
        <span class="category-count">${count} items</span>
        </a>`;
    }).join("");
}
});