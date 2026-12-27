/* =========================================
   SHEEVER STITCHES
   HOMEPAGE PRODUCT DATA
========================================= */

const featuredProducts = [
    {
        id: "tailored-trousers",
        name: "Ivory-Silk-Poplin-Shirt-&-Taupe Pleated-Wide-Leg Trousers",
        category: "tailoring",
        categoryName: "Tailoring",
        price: 75000,
        imageClass: "product-image-trousers",
        image: "images/Ivory-Silk-Poplin-Shirt-&-Taupe-Pleated-Wide-Leg-Trousers.jpg"
    },

   {
        id: "sheever-gilded-crepe-abaya",
        name: "The Sheever Gilded Crepe Abaya",
        category: "evening",
        categoryName: "Evening",
        price: 185000,
        imageClass: "product-image-evening",
        image: "images/The-Sheever-Gilded-Crepe-Abaya.jpg"
    },

     {
        id: "sheever-emerald-bias-gown",
        name: "The Sheever Emerald Bias Gown",
        category: "evening",
        categoryName: "Evening",
        price: 110000,
        imageClass: "product-image-evening",
        image: "images/The-Sheever-Emerald-Bias-Gown.jpg"
    },
  

    {
        id: "sheever-bronze-jacquard-kimono-set",
        name: "The Sheever Bronze Jacquard Kimono Set",
        category: "dresses",
        categoryName: "Dresses",
        price: 150000,
        imageClass: "product-image-dress",
        image: "images/The-Sheever-Bronze-Jacquard-Kimono-Set.jpg"
    },
    
];

/* =========================================
   PRODUCT GRID
========================================= */

const featuredProductsContainer =
    document.getElementById("featuredProducts");





/* =========================================
   CREATE PRODUCT CARD
========================================= */

function createProductCard(product) {

    return `
        <a
            href="product.html?id=${product.id}"
            class="product-card"
            aria-label="View ${product.name}"
        >

            <div class="product-image-wrapper">

                <div
                    class="product-image ${product.imageClass}"
                >

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                    >

                </div>

                <span class="product-quick-view">
                    View Product
                </span>

            </div>


            <div class="product-info">

                <h3 class="product-name">
                    ${product.name}
                </h3>

                <p class="product-category">
                    ${product.category}
                </p>

                <p class="product-price">
                    ${formatPrice(product.price)}
                </p>

            </div>

        </a>
    `;
}

/* =========================================
   RENDER PRODUCTS
========================================= */

function renderFeaturedProducts() {

    if (!featuredProductsContainer) {
        return;
    }

    featuredProductsContainer.innerHTML =
        featuredProducts
            .map(createProductCard)
            .join("");
}


renderFeaturedProducts();

const catalogProducts = [
    {
        id: "sheever-corset-midi-layered-modest-ensemble",
        name: "The Sheever Corset Midi Layered Modest Ensemble",
        category: "Dresses",
        price: 135000,
        description:
            "A refined silhouette designed with timeless elegance and effortless movement.",
        details:
            "Designed with a refined silhouette and considered proportions for a timeless finish.",
        sizes: ["XS", "S", "M", "L", "XL"],
        imageClass: "product-image-dress",
        image: "images/The-Sheever-Corset-Midi-Layered-Modest-Ensemble.jpg"
    },
     {
        id: "sheever-bronze-jacquard-kimono-set",
        name: "The Sheever Bronze Jacquard Kimono Set",
        category: "Dresses",
        price: 150000,
        description:
            "Sun-drenched Afro-luxury designed for effortless movement. The Sheever Bronze Jacquard Kimono Set layers a floor-grazing bronze-gold woven silk-jacquard open kimono with wide draped sleeves over a luminous ivory silk-satin maxi slip dress.",
        details:
            "Two-piece resort set featuring a tonal botanical-weave bronze silk-jacquard kimono robe and a bias-cut ivory satin maxi slip.",
        sizes: ["XS", "S", "M", "L", "XL"],
        imageClass: "product-image-dress",
        image: "images/The-Sheever-Bronze-Jacquard-Kimono-Set.jpg"
    },

    {
        id: "classic-blazer",
        name: "The Atelier Obsidian Suit",
        category: "Tailoring",
        price: 95000,
        description:
            "Sharp architectural tailoring softened by a fluid, feminine line. Cut from matte obsidian virgin wool-crepe, the Atelier Blazer features elongated notch lapels, structured shoulders, and a signature antique brushed-brass button at the waist. Pair it with the matching straight-leg pressed trousers for commanding boardroom presence or drape it over evening silk.",
        details:
            "Single-breasted front with antique brushed-brass hardware and matching cuff buttons,Fully lined with a fluid viscose blend for comfort and ease of movement.",
        sizes: ["XS", "S", "M", "L", "XL"],
        imageClass: "product-image-blazer",
        image: "images/Obsidian-Black-Single-Breasted-Wool-Blazer-&-Tailored-Suiting.jpg"
    },
     {
        id: "valencia-gown",
        name: "The Valencia Draped Velvet Evening Gown",
        category: "Evening",
        price: 160000,
        description:
            "Rich, architectural, and effortlessly sensual, the Valencia Evening Gown pairs a folded satin-sheen crossover Bardot collar with a waist-defining silk-velvet silhouette. Softly gathered hip draping cascades into a floor-pooling hem accented by a clean side slit for graceful movement.",
        details:
            "Cut from plush wine-burgundy silk-velvet, the Valencia Gown features a sculpted off-the-shoulder crossover neckline and a fluid column skirt with an alluring thigh-high slit.",
        sizes: ["XS", "S", "M", "L", "XL"],
        imageClass: "product-image-evening",
        image: "images/The-Valencia-Draped-Velvet-Evening-Gown.jpg"
    },

    {
        id: "silk-evening-set",
        name: "The Céleste Hand-Beaded Organza Gown",
        category: "Evening",
        price: 120000,
        description:
            "Crafted for grand evening entrances, the Céleste Couture Gown features a sheer boat-neck illusion yoke and sculpted bodice adorned with tonal midnight crystals and delicate glass beadwork. At the waist, the hand-embellished motifs dissolve into knife-pleated silk organza that catches the light with every step.",
        details:
            "The Céleste Gown unites an intricately hand-beaded illusion-mesh bodice with a fluid, floor-sweeping pleated silk-organza skirt for unforgettable black-tie presence.",
        sizes: ["XS", "S", "M", "L", "XL"],
        imageClass: "product-image-evening",
        image: "images/The-Céleste-Hand-Beaded-Organza-Gown.jpg"
    },

    {
        id: "tailored-trousers",
        name: "Ivory Silk-Poplin Shirt & Taupe Pleated Wide-Leg Trousers",
        category: "Tailoring",
        price: 75000,
        description:
            "Effortless authority in two timeless pieces. The Savoy Shirt—spun from a fluid mulberry silk and crisp cotton-poplin blend—is tucked cleanly into the floor-skimming Mayfair Trousers, cut from breathable taupe suiting wool with deep double front pleats and sharp pressed creases.",
        details:
            "A versatile tailored essential with a refined silhouette and considered proportions.",
        sizes: ["XS", "S", "M", "L", "XL"],
        imageClass: "product-image-trousers",
        image: "images/Ivory-Silk-Poplin-Shirt-&-Taupe-Pleated-Wide-Leg-Trousers.jpg"
    },
    // 1. Emerald Silk-Charmeuse Gown
    {
        id: "sheever-emerald-bias-gown",
        name: "The Sheever Emerald Bias Gown",
        category: "Evening",
        price: 175000,
        description:
            "Liquid-smooth and effortlessly luminous, the Sheever Emerald Bias Gown is cut from heavy emerald-jade silk charmeuse to skim the silhouette with fluid grace. Delicate spaghetti straps suspend a softly draped cowl neckline that transitions into a floor-sweeping trumpet hem.",
        details:
            "Spun from 100% heavyweight emerald silk charmeuse, featuring a bias-cut column silhouette, draped cowl neckline, and subtle puddle train.",
        sizes: ["XS", "S", "M", "L", "XL"],
        imageClass: "product-image-evening",
        image: "images/The-Sheever-Emerald-Bias-Gown.jpg"
    },

    // 2. Champagne Silk-Duchesse Corset Midi Dress
    {
        id: "sheever-corset-midi",
        name: "The Sheever  Corset Midi",
        category: "Dresses",
        price: 115000,
        description:
            "Architectural corsetry meets classic daytime romance. Sculpted from luminous champagne-sand silk-duchesse satin, the Sheever Duchesse Corset Midi features internal boning, a sweetheart bustier neckline, and wide structured straps flowing into a crisp box-pleated A-line skirt.",
        details:
            "Crafted from heavyweight champagne silk-duchesse satin with a boned sweetheart bodice, concealed back zip, and full box-pleated midi skirt.",
        sizes: ["XS", "S", "M", "L", "XL"],
        imageClass: "product-image-dresses",
        image: "images/The-Sheever-Duchesse-Corset-Midi.jpg"
    },

    // 3. Obsidian & Gold Embroidered Abaya (Editorial Lookbook View)
    {
        id: "sheever-gilded-crepe-abaya",
        name: "The Sheever Gilded Crepe Abaya",
        category: "Evening",
        price: 185000,
        description:
            "Regal modesty elevated by couture craftsmanship. Cut from fluid obsidian-black matte Japanese crepe, the Sheever Gilded Crepe Abaya is framed along the open lapels and wide cuffs with intricate antique-gold geometric embroidery and paired with a matching black silk inner slip.",
        details:
            "Two-piece ensemble in breathable matte Japanese crepe with metallic antique-gold geometric border embroidery and a fluid satin-finish inner slip.",
        sizes: ["XS", "S", "M", "L", "XL"],
        imageClass: "product-image-evening",
        image: "images/The-Sheever-Gilded-Crepe-Abaya.jpg"
    },
];


const productCategory =
    document.getElementById("productCategory");

const productName =
    document.getElementById("productName");

const productPrice =
    document.getElementById("productPrice");

const productDescription =
    document.getElementById("productDescription");

const productDetails =
    document.getElementById("productDetails");

const productImage =
    document.getElementById("productImageElement");



const sizeOptions =
    document.getElementById("sizeOptions");

const selectedSize =
    document.getElementById("selectedSize");

const quantityValue =
    document.getElementById("quantityValue");

const decreaseQuantity =
    document.getElementById("decreaseQuantity");

const increaseQuantity =
    document.getElementById("increaseQuantity");

const addToBag =
    document.getElementById("addToBag");

const productMessage =
    document.getElementById("productMessage");




function getProductFromUrl() {

    const params =
        new URLSearchParams(window.location.search);

    const productId =
        params.get("id");

    return catalogProducts.find(
        product => product.id === productId
    );
}


const currentProduct =
    getProductFromUrl();


let selectedProductSize = null;
let quantity = 1;


function renderProduct(product) {
     if (!productName) 
        return;
    if (!product) {
        productName.textContent = "Product Not Found";

        productCategory.textContent = "";

        productPrice.textContent = "";

        productDescription.textContent =
            "The product you are looking for could not be found.";

        productDetails.textContent = "";

        addToBag.disabled = true;

        return;
    }


    productCategory.textContent =
        product.category;

    productName.textContent =
        product.name;

    productPrice.textContent =
        formatPrice(product.price);

    productDescription.textContent =
        product.description;

    productDetails.textContent =
        product.details;

   productImage.className =
    `product-main-image ${product.imageClass}`;

productImage.src =
    product.image;

productImage.alt =
    product.name;




    sizeOptions.innerHTML =
        product.sizes
            .map(size => `
                <button
                    type="button"
                    class="size-button"
                    data-size="${size}"
                >
                    ${size}
                </button>
            `)
            .join("");


    setupSizeButtons();
}


function setupSizeButtons() {

    const sizeButtons =
        document.querySelectorAll(".size-button");

    sizeButtons.forEach(button => {

        button.addEventListener("click", () => {

            sizeButtons.forEach(
                item => item.classList.remove("selected")
            );

            button.classList.add("selected");

            selectedProductSize =
                button.dataset.size;

            selectedSize.textContent =
                selectedProductSize;

            productMessage.textContent = "";
        });

    });
}


function updateQuantity() {

    quantityValue.textContent =
        quantity;
}


if (decreaseQuantity) {

    decreaseQuantity.addEventListener("click", () => {

        if (quantity > 1) {
            quantity--;
            updateQuantity();
        }

    });

}


if (increaseQuantity) {

    increaseQuantity.addEventListener("click", () => {

        quantity++;
        updateQuantity();

    });

}


if (addToBag) {

    addToBag.addEventListener("click", () => {

        const defaultBagText = addToBag.textContent.trim();
    let bagTextTimer;

        if (!currentProduct) {
            return;
        }

        if (!selectedProductSize) {
            productMessage.textContent =
                "Please select a size before adding this piece to your bag.";
            return;
        }

        addToCart(
            {
                id: currentProduct.id,
                name: currentProduct.name,
                category: currentProduct.category,
                price: currentProduct.price,
                size: selectedProductSize,
                image: currentProduct.image,
                imageClass: currentProduct.imageClass
            },
            quantity
        );

        productMessage.textContent =
            `${currentProduct.name} has been added to your bag.`;

             // Change the button text, then restore it after 2 seconds
        addToBag.textContent = "Added to Bag ✓";
        addToBag.classList.add("is-added");

        clearTimeout(bagTextTimer);

        bagTextTimer = setTimeout(() => {
            addToBag.textContent = defaultBagText;
            addToBag.classList.remove("is-added");
        }, 2000);

    });

}





/* ========================================
   WISHLIST
======================================== */






function updateWishlistButton(product) {

    const button =
        document.getElementById("addToWishlist");

    if (!button) {
        return;
    }


    const wishlist =
        getWishlist();

    const isSaved =
        wishlist.some(
            item =>
                item.id === product.id
        );


    if (isSaved) {

        button.classList.add("is-saved");

        button.innerHTML =
            `
                <span aria-hidden="true">♥</span>
                Saved to Wishlist
            `;

    } else {

        button.classList.remove("is-saved");

        button.innerHTML =
            `
                <span aria-hidden="true">♡</span>
                Add to Wishlist
            `;

    }

}


function toggleWishlist(product) {

    const wishlist =
        getWishlist();

    const existingIndex =
        wishlist.findIndex(
            item =>
                item.id === product.id
        );


    if (existingIndex !== -1) {

        wishlist.splice(
            existingIndex,
            1
        );

    } else {

        wishlist.push({

            id: product.id,

            name: product.name,

            category:
                product.category || "",

            price:
                Number(product.price),

            image:
                product.image || "images/grey-dress.jpeg",

            imageClass:
                product.imageClass || ""

        });

    }


    saveWishlist(wishlist);

    updateWishlistButton(product);
    updateCounts();

}

/* ========================================
   WISHLIST BUTTON
======================================== */

const addToWishlist =
    document.getElementById("addToWishlist");

if (addToWishlist) {

    addToWishlist.addEventListener("click", () => {

        if (!currentProduct) {
            return;
        }

        toggleWishlist(currentProduct);

    });

}


/* ========================================
   INITIAL STATE
======================================== */

renderProduct(currentProduct);

if (currentProduct) {
    updateWishlistButton(currentProduct);
}

updateCounts();
