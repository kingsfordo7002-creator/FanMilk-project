
const PRODUCTS=[
    {
        id:1,
        name:" FanIce Vanilla Ice Cream", category:"Vanilla Ice Cream",
        description:"Classic vanilla flavor made with the finest ingredients.",
        price:5.00,
        image:"images/vanilla ice cream.png"
    },
    {
        id:2,
        name:"FanChoco Ice Cream", category:"Chocolate Ice Cream",
        description:"Rich and creamy chocolate ice cream for chocolate lovers.",
        price:4.50,
        image:"images/Chocolate Fan Ice.jpg"
    },
    {
        id:3,
        name:" SuperYogo Lemon flavoured Ice Cream", category:"Lemon Ice Cream",
        description:"Refreshing lemon flavor that captures the essence of summer.",
        price:6.00,
        image:"images/fanyogo lemon.jpg"
    },
    {
        id:4,
        name:" FanYogo Strawberry Flavoured Ice Cream", category:"Strawberry Ice Cream",
        description:"Fresh strawberry flavor that will delight your taste buds.",
        price:5.00,
        image:"images/FanYogo Strawberry.jpg"
    },

     {
        id:5,
        name:" FanIce Vanilla & Strawberry flavoured Ice Cream 2L", category:"Vanilla Ice Cream",
        description:"Classic vanilla flavor made with the finest ingredients.",
        price:25.00,
        image:"images/fanIce Vanilla strawberry.png"
    },

     {
        id:6,
        name:"FanVanille Ice Cream", category:"Vanilla Ice Cream",
        description:"Classic vanilla flavor made with the finest ingredients.",
        price:6.00,
        image:"images/fanVanille.png"
    },

     {
        id:7,
        name:" FanIce Vanilla Flavoured Ice Cream 250ml", category:"Vanilla Ice Cream",
        description:"Classic vanilla flavor made with the finest ingredients.",
        price:15.00,
        image:"images/FanIce vanilla flavored ice cream 250ml.png"
    },

     {
        id:8,
        name:" FanMaxx Strawberry flavoured Ice Cream",  category:"Strawberry Ice Cream",
        description:"Fresh strawberry flavor that will delight your taste buds.",
        price:7.00,
        image:"images/FanMaxx.png"
    },

     {
        id:9,
        name:"Chocolate & Vanilla Floavoured Ice Cream",   category:"Chocolate Ice Cream",
        description:"Rich and creamy chocolate ice cream for chocolate lovers.",
        price:25.00,
        image:"images/frosty bite vanilla & chocolate flavoured 2l ice cream.png"
    },

     {
        id:10,
        name:"Superyogo Ice Cream",    category:"Superyogo Ice Cream",
        description:"Plain and skimmed yoghurt ice cream.",
        price:6.00,
        image:"images/Superyogo icecream.jpg"
    },

     {
        id:11,
        name:"FanIce Vanilla flavoured Ice Cream 500ml", category:"Vanilla Ice Cream",
        description:"Classic vanilla flavor made with the finest ingredients.",
        price:12.00,
        image:"images/fanice American Vanilla Icecream 500ml.png"
    },

     {
        id:12,
        name:"FanYogo Mango Flavoured Ice Cream", category:"Mango Ice Cream",
        description:"Refreshingly tropical mango flavor.",
        price:6.00,
        image:"images/fanyogo mango.jpg"
    }
];


const ALL="ALL";
const CATEGORIES=[...new Set(PRODUCTS.map((p)=>p.category))];

function formatPrice(n){
    return "GH₵" + n.toFixed(2);
}

function productMedia(p){ if (p.image) {
    return `<img src="${p.image}" alt="${p.name}">`;
  }
  return `<img src="images/default-product-image.jpg" alt="${p.name}" loading ="lazy">`;
}


function productCard(p){
    return `
    <article class="card">
        <div class="card-media">
            ${productMedia(p)}</div>
        <div class="card-body">
        <p class="category">${p.category}</p>
            <h3 class="card-title">${p.name}</h3>

            <p class="card-description">${p.description}</p>

            <div class="card-foot">

            <span class="card-price">${formatPrice(p.price)}</span>

            <button class="btn btn-primary add-to-cart-btn" data-add="${p.id}">Add to Cart</button>
            </div>
        </div>
    </article>
`;}

document.addEventListener("DOMContentLoaded", () => {
    const grid= document.getElementById("product-grid");
    const search =document.getElementById("search");
    const sort =document.getElementById("sort");
    const filters=document.getElementById("filters");
    const resultCount=document.getElementById("result-count");

    const params =new URLSearchParams(location.search);

    let activeCategory=CATEGORIES.includes(params.get("category")) ?params.get("category") : ALL;

    if(filters) {
    filters.innerHTML =["ALL", ...CATEGORIES].map(Category => 
        `<button class="chip" data-category="${Category}>${Category}</button>`
    ).join("");
}

    function render() {
        const term= search? search.value.trim().toLowerCase() : "";

        let list=PRODUCTS.filter(p=>
        (activeCategory===ALL || p.category ===activeCategory) && (p.name.toLowerCase ().includes(term) || p.description.toLowerCase().includes(term))
        );

        const sorters={
            featured: (a,b) => b.featured
 - (a.featured || 0) || a.id - b.id,
 "price-asc": (a, b) => a.price -b.price,
 "price-desc": (a, b) =>b.price -a.price,
 name: (a, b) => a.name.localeCompare(b.name),
        };
        const sortKey =sort? sort.value : "";
        if(sorters[sortKey]){
        list.sort(sorters[sort.value]);
        }

        if (filters) { 
        filters.querySelectorAll(".chip").forEach(chip => {
            chip.classList.toggle("active" , chip.dataset.category === activeCategory);
        });
    }

        if(resultCount){
        resultCount.textContent= `${list.length} ${list.length === 1 ? "item" : "items"}`;
        }
         
        if(grid) {
        grid.innerHTML = list.length
        ? list.map(productCard).join("")
        : `<p class="no-results">No products match your search.</p>`;
        }

    }
     if(filters) {
    filters.addEventListener("click", e => {
        const chip =e.target.closest("[data-category]");
        if (!chip) return;
        activeCategory =chip.dataset.category;
        const url=new URL(location);
        if (activeCategory ===ALL) url.searchParams.delete("category", activeCategory);
        history.replaceState(null, "",url);
        render();
    });
}
    if (search) {
    search.addEventListener("input", render);
    }
    if(sort) {
    sort.addEventListener("change", render);
    }
    render();

   

if (filters) {
  filters.innerHTML = [ALL, ...CATEGORIES]
    .map(
      (category) =>
        `<button type="button" class="chip" data-category="${category}">${category}</button>`
    )
    .join("");

  filters.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-category]");
    if (!chip) return;

    activeCategory = chip.dataset.category;

    const url = new URL(location);
    if (activeCategory === ALL) {
      url.searchParams.delete("category");
    } else {
      url.searchParams.set("category", activeCategory);
    }
    history.replaceState(null, "", url);
    render();

    });
}

document.addEventListener("click", (e) => {
    const toggle = e.target.closest(".nav-toggle");
    if (toggle) {

    const nav =
    document.getElementById(".nav-links") ||
    document.querySelector(".nav-links, nav");
    document.getElementById("header nav")
    if (!nav) {

    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    }
    return;
}

});
});
