//Custom Inline SVG Scene Generator (Zero external images required)
function getFurnitureSVG(type, mainColor="#c7b299"){
    const scenes={
        hero:
        <svg viewBox="0 0 1000 360" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#e5dccb"/>
                    <stop offset="100%" stop-color="#cfc1aa"/>
                </linearGradient>
                <linearGradient id="flootGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#8b6240"/>
                    <stop offset="100%" stop-color="#68452a"/>
                </linearGradient>
            </defs>
            //Room Wall & Floor
            <rect width="1000" height="255" fill="url(#wallGrad)"/>
            <rect y="255" width="1000" height="105" fill="url(#floorGrad)"/>
            //window with sunlight
            <rect x="740" y="25" width="190" height="190" rx="4" fill="#f7f1e3" stroke="#5c4938" stroke-width="6"/>
            <line x1="835" y1="25" x2="835" height="215" stroke="#5c4938" stroke-width="4"/>
            <line x1="740" y1="120" x2="930" y2="120" stroke="#5c4938" stroke-width="4"/>
            //Framed Art
            <rect x="330" y="38" width="90" height="110" fill="#faf6ef" stroke="#4a3b2c" stroke-width="4"/>
            <circle cx="375" cy="85" r="24" fill="#2d4f39"/>
            <rect x="445" y="50" width="75" height="90" fill="#faf6ef" stroke="#4a3b2c" stroke-width="4"/>
            <path d="M460 120 Q482 70 505 120 Z" fill="#c89d54"/>
            //Area rug
            <ellipse cx="520" cy="305" rx="310" ry="38" fill="#dfd5c5" stroke="#c3b49b" stroke-width="2"/>
            //Emerald Velvet Sofa
            <g transform="translate(260, 150)">
                <rect x="18" y="102" width="10" height="24" rx="2" fill="#3a281c"/>
                <rect x="352" y="102" width="10" height="24" rx="2" fill="#3a281c"/>
                <rect x="10" y="22" width="360" height="65" rx="14" fill="#1e4631"/>
                <rect x="0" y="46" width="28" height="58" rx="10" fill="#183827"/>
                <rect x="352" y="46" width="28" height="58" rx="10" fill="#183827"/>
                <rect x="24" y="68" width="110" height="26" rx="8" fill="#25543b"/>
                <rect x="136" y="68" width="108" height="26" rx="8" fill="#25543b"/>
                <rect x="246" y="68" width="110" height="26" rx="8" fill="#25543b"/>
                <rect x="16" y="88" width="348" height="18" rx="6" fill="#163324"/>
                //Throw pillows
                <rect x="36" y="34" width="38" height="36" rx="8" transform="rotate(-8 36 34)" fill="#d69b4e"/>
                <rect x="304" y="32" width="38" height="36" rx="8" transform="rotate(8 304 32)" fill="#e8dfd1"/>
            </g>
            //Round Walnut Coffee Table
            <g transform="translate(465, 252)">
                <rect x="25" y="14" width="90" height="28" rx="6" fill="#6b4426"/>
                <ellipse cx="70" cy="14" rx="75" ry="13" fill="#8b5a34"/>
                <rect x="52" y="4" width="26" height="8" rx="2" fill="#f5efe6"/>
            </g>
            //Cognac Accent Chair
            <g transform="translate(715, 185)">
                <path d="M22 72 L14 102 M78 72 L86 102" stroke="#3a281c" stroke-width="5" stroke-linecap="round"/>
                <rect x="14" y="12" width="72" height="48" rx="14" fill="#b87333"/>
                <rect x="8" y="48" width="84" height="24" rx="9" fill="#9e5f24"/>
            </g>
        </svg>
        sofa: `
        <svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
            <rect width="320" height="145" fill="#efe9de"/>
            <rect y="145" width="320" height="55" fill="#dfd5c5"/>
            <rect x="115" y="24" width="90" height="54" rx="4" fill="#fff" stroke="#cbbba4" stroke-width="3"/>
            <circle cx="148" cy="50" r="12" fill="#7c9682"/>
            <rect x="64" y="144" width="8" height="18" rx="2" fill="#5b4230"/>
            <rect x="248" y="144" width="8" height="18" rx="2" fill="#5b4230"/>
            <rect x="58" y="88" width="204" height="44" rx="10" fill="${mainColor}"/>
            <rect x="46" y="102" width="20" height="42" rx="7" fill="${mainColor}" filter="brightness(0.9)"/>
            <rect x="254" y="102" width="20" height="42" rx="7" fill="${mainColor}" filter="brightness(0.9)"/>
            <rect x="64" y="122" width="95" height="18" rx="6" fill="${mainColor}" filter="brightness(1.06)"/>
            <rect x="161" y="122" width="95" height="18" rx="6" fill="${mainColor}" filter="brightness(1.06)"/>
            <rect x="56" y="136" width="208" height="12" rx="4" fill="#4e3828"/>
</svg>
`,
dining:`
<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
  <rect width="320" height="145" fill="#ebe5da"/>
  <rect y="145" width="320" height="55" fill="#ebe5da"/>
  //Pendant Light
  <line x1="160" y1="0" x2="160" y2="34" stroke="#3a332c" stroke-width="2"/>
  <path d="M138 50 Q160 28 182 50 Z" fill="#2d4435"/>
  //Left & Right Chairs
  <rect x="66" y="88" width="32" height="36" rx="5" fill="#4b3525"/>
  <rect x="70" y="122" width="6" height="38" fill="#3a281b"/>
  <rect x="90" y="122" width="6" height="38" fill="#3a281b"/>
  <rect x="222" y="88" width="32" height="36" rx="5" fill="#4b3525"/>
  <rect x="224" y="122" width="6" height="38" fill="#3a281b"/>
  <rect x="244" y="122" width="6" height="38" fill="#3a281b"/>
  //Dining Table
  <rect x="104" y="114" width="10" height="50" fill="#5e4029"/>
  <rect x="206" y="114" width="10" height="50" fill="#5e4029"/>
  <rect x="84" y="104" width="152" height="12" rx="4" fill="${mainColor}"/>
  //Centerpiece Vase
  <ellipse cx="160" cy="96" rx="9" ry="10" fill="#ffffff"/>
  <path d="M160 86 L153 72 M160 86 L167 74" stroke="#48652" stroke-width="2" stroke-linecap="round"/>
  </svg>
`,
chair: `
<svg viewBox="0 0 320 200" xmlns="https://www.w3.org/2000/svg">
<rect width="320" height="145" fill="#efe9df"/>
<rect y="145" width="320" height="55" fill="#ded4c3"/>
<circle cx="242" cy="118" r="22" fill="#d9cbb8"/>
<path d="M242 96 C234 76 238 64 244 58M242 96 C250 78 256 68 252 60" stroke="#3c6347" stroke-width="3" stroke-linecap="round" fill="none"/>
//Accent Armchair
<path d="M122 132 L112 164 M198 132 L208 164" stroke="#3b291c" stroke-width="6" stroke-linecap="round"/>
<rect x="114" y="64" width="92" height="56" rx="18" fill="${mainColor}"/>
<rect x="104" y="104" width="112" height="30" rx="11" fill="${mainColor}" filter="brightness(0.88)"/>
<rect x="122" y="110" width="76" height="18" rx="8" fill="${mainColor}" filter="brightness(1.08)"/>
</svg>
`,
bed:`
<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="145" fill="#ede7dc"/>
<rect y="145" width="320" height="55" fill="#dcd2c0"/>
<rect x="68" y="58" width="184" height="64" rx="10" fill="#8b6b4e"/>
<rect x="84" y="76" width="68" height="26" rx="6" fill="#ffffff"/>
<rect x="168" y="76" width="68" height="26" rx="6" fill="#ffffff"/>
<rect x="62" y="98" width="196" height="46" rx="8" fill="${mainColor}"/>
<rect x="62" y="122" width="196" height="24" rx="6" fill="#faf7f2"/>
<rect x="74" y="144" width="10" height="16" fill="#4f3928"/>
<rect x="236" y="144" width="10" height="16" fill="#4f3928"/>
</svg>
`,
desk:`
<svg viewBox="0 0 320 200" xmlns="https://www.w3.org/2000/svg">
<rect width="320" height="145" fill="#ece6db"/>
<rect y="145" width="320" height="55" fill="#dad0be"/>
<rect x="74" y="106" width="10" height="54" fill="#3a2c22"/>
<rect x="236" y="106" width="10" height="54" fill="#3a2cc22"/>
<rect x="64" y="96" width="192" height="12" rx="4" fill="${mainColor}"/>
<rect x="132" y="64" width="56" height="30" rx="3" fill="#2b332e"/>
<rect x="155" y="94" width="10" height="4" fill="#2b332e"/>
<circle cx="96" cy="88" r="8" fill="#3f6249"/>
</svg>
`,
decor: `
<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="145" fill="#efe9de"/>
<rect y="145" width="320" height="55" fill="#dfd5c4"/>
<rect x="108" y="126" width="104" height="32" rx="6" fill="#8b6343"/>
<rect d="M136 126 C126 102 132 84 146 84 C160 84 166 102 156 126 Z" fill="${mainColor}"/>
<circle cx="186" cy="110" r="16" fill="#d9cbb8"/>
<path d="M146 84 L138 56 M146 84 L156 58" stroke="#3c6146" stroke-width="2.5" stroke-linecap="round"/>
</svg>
 `
    };
    return scenes[type] || scenes.sofa;
    }
    //Product Catalog Data
    const PRODUCTS=[
    {
    id:"modern-sofa",
    name:"Modern Sofa",
    category:"Living Room",
    deal:true,
    price:799,
    oldPrice:999,
    discount:"-20%",
    svgType:"sofa",
    swatches:[
    {name:"Oat Beige", hex:"#c7b299"},
    {name:"Forest Green", hex:"#2d5136"},
    {name:"Slate Charcoal", hex:"#5a605d"}
    ]
    },
    {
    id:"dining-table",
    name:"Dining Table",
    category:"Dining",
    deal:true,
    price:599,
    oldPrice:699,
    discount:"-15%",
    svgType:"dining",
    swatches:[
    {name:"Warm Walnut", hex:"#8e5d38"},
    {name:"Natural Oak", hex:"#c29b6e"},
    {name:"Espresso", hex:"#4a3222"}
    ]
    },
    {
    id:"accent-chair",
    name:"Accent Chair",
    category:"Living Room",
    deal:true,
    price:299,
    oldPrice:399,
    discount:"-25%",
    svgType:"chair",
    swatches:[
    {name:"Emerald Velvet", hex:"#244c36"},
    {name:"Saddle Tan",hex:"#b87438"},
    {name:"Cream Boucle", hex:"#dfd5c5"}
    ]
    },
    {
    id:"platform-bed",
    name:"Nordic Platform Bed",
    category:"Bedroom",
    deal:false,
    price:849,
    oldPrice:9999,
    discount:"-15%",
    svgType:"bed",
    swatches:[
    {name:"Sage Linen", hex:"#6a8471"},
    {name:"Sandstone", hex:"#cbbba4"},
    {name:"Deep Pine", hex:"#294635"}
    ]
    },
    {
    id:"studio-desk",
    name:"Architect Studio Desk",
    category:"Office",
    deal:false,
    price:449,
    oldPrice:529,
    discount:"-15%",
    svgType:"desk",
    swatches: [
    {name:"Smoked Oak", hex:"#7d5436"},
    {name:"Honey Ash", hex:"#bc9364"}
    ]
},
    {
    id:"ceramic-vessel",
    name:"Artisan Ceramic Set",
    category:"Decor",
    deal:true,
    price:129,
    oldPrice:169,
    discount:"-24%",
    svgType:"decor",
    swatches:[
    {name:"Terracotta", hex:"#b66847"},
    {name:"Moss Glaze", hex:"#4a6b53"}
    ]
    }
    ];
    const FEATURED_CATEGORIES=[
    {label:"Sofas", filterCategory:"Living Room", svgType:"sofa",color:"#2d513b"},
    {label:"Tables", filterCategory:"Dining", svgType:"dining",color:"#8e5d38"},
    {label:"Chairs", filterCategory:"Living Room", svgType:"chair", color:"#244c36"},
    {label:"Decor", filterCategory:"Decor", svgType:"decor",color:"#b66847"}
    ];
    //Application State
    let activeCategory="all";
    let searchQuery="";
    const cardSelections={};
    PRODUCTS.forEach((p)=>{
        cardSelections[p.id]={qty:1,swatchIndex:0};
    });
    //Cart Initialization with localsStorage persistence
    const CART_STORAGE_KEY="furnitureco_cart_v1";
    let cart=loadCart();
    function loadCart(){
    try{
    const saved=localStorage.getItem(CART_STORAGE_KEY);
    if (saved){
    const parsed=JSON.parse(saved);
    if(Array.isArray(parsed)) return parsed;
    }
    } catch(e){
     console.warn("Could not read cart from localStorage:",e);
     }
     return[
     {id:"modern-sofa", name:"modern Sofa",price:799,qty:1,swatch:"Oat Beige",colorHex:"#c7b299",svgtype:"sofa"},
     {id:"dining-table",name:"dining Table", price:599,qty:1, swatch:"Warm Walnut",colorHex:"#8e5d38",svgType:"dining"}
     ];
    }
     function saveCart(){
     try{
     localStorage.setItem(CART_STORAGE_KEY,JSON.stringify(cart));
     } catch(e) {
      console.warn("Could not save cart to local Storage:",e);
      }
      }
      //Toast Notification Helper
      let toastTimer;
      function showToast(message){
      const toastEl=document.getElementById("toastNotification");
      toastEl.textContent=message;
      toastEl.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer=setTimeout(()=>{
        toastEl.classList.remove("show");
        },2400);
        }
        //Render Hero SVG
        function renderProducts(){
        const grid=document.getElementById("productGrid");
        const emptyState=document.getElementById("emptySearchState");
        const filterLabel=document.getElementById("activeFilterLabel");
        const filtered=PRODUCTS.filter((product)=>{
            const matchesCat=
            activeCategory==="all" ||
            (activeCategory==="Deals" ? product.deal: product.category===activeCategory);
            const q=searchQuery.trim().toLowerCase();
            const matchesSearch=
            !q ||
            product.name.toLowerCase().includes(q) ||
            product.category.toLowerCase().includes(q);
            return matchesCat && matchesSearch;
            });
            if(activeCategory==="all" && !searchQuery){
            filterLabel.textContent="Showing all handcrafted pieces";
            } else {
                filterLabel.textContent=`Filtered by:${activeCategory==="all" ? "All" : activeCategory}${searchQuery ? `. "${searchQuery}"` : ""}`;
        }
                if(filtered.length===0){
                grid.innerHTML="";
                emptyState.hidden=false;
                return;
                }
                emptyState.hidden=true;
                grid.innerHTML=filtered
                .map((product)=>{
                    const sel=cardSelections[product.id];
                    const activeSwatch=product.swatches[sel.swatchIndex];
                    return`
                    <article class="product-card" data-product-id="${product.id}">
                    <div class="product-meta-top">
                    <h3 class="product-title">${product.name}</h3>
                    <span class="product-cat-tag">${product.category}</span>
                    </div>
                    <div class="price-row">
                    <span class="current-price">$${product.price.toLocaleString()}</span>
                    <span class="old-price">$${product.oldPrice.toLocaleString()}</span>
                    </div>
                    <div class="swatch-row" aria-label="color options">
                    ${product.swatches
                        .map(
                            (sw,idx)=>`
                            <button
                            type="button"
                            class="swatch-btn ${idx===sel.swatchIndex ? "selected" : ""}"
                            style="background-color:${sw.hex};"
                            title="${sw.name}"
                            aria-label="${sw.name}"
                            onclick="selectSwatch('${product.id}',${idx})"
                            ></button>
                            `
                        )
                        .join("")}
                        <span class="swatch-name">${activeSwatch.name}</span>
                        </div>
                        <button type="button" class="btn-primary add-btn" onclick="addProductToCart('${product.id}')">Add to Cart</button>
                        </div>
                        </div>
                        </article>
                        `;
                    })
                    .join("");
                }
                //Product Card Interactions
                window.selectSwatch=function(productId,swatchIndex) {
                    cardSelections[productId].swatchIndex=swatchIndex;
                    renderProducts();
                };
                window.changeCardQty=function(productId,delta){
                    const next=Math.max(1,Math.min(10,cardSelection[productId].qty + delta));
                    cardSelections[productId].qty=next;
                    const qtyEl.textContent=next;
                    if(qtyEl) qtyEl.textContent=next;
                };
                window.addProductToCart=function(productId){
                    const product=PRODUCTS.find((p)=>p.id===productId);
                    if(!product) return;
                    const sel=cardSelections[productId];
                    const swatch=product.swatches[sel.swatchIndex];
                    const existing=cart.find((item)=>item.id===product.id && item.swatch===swatch.name);
                    if(existing){
                        existing.qty += sel.qty;
                    } else {
                        cart.push({
                            id:product.id,
                            name:product.name,
                            price:product.price,
                            qty:sel.qty,
                            swatch: swatch.name,
                            colorHex:swatch.hex,
                            svgType:product.svgType
                        });
                    }
                    sel.qty=1;
                    saveCart();
                    renderCart();
                    showToast(`Added ${product.name} (${swatch.name}) to cart`);
                };
                //Render Shopping Cart
                function renderCart(){
                    const listEl=document.getElementById("cartItemsList");
                    const headerBadge=document.getElementById("headerCartCount");
                    const totalEl=document.getElementById("cartTotalAmount");
                    const totalItems=cart.reduce((sum,item)=>sum+item.qty,0);
                    const totalPrice=cart.reduce((sum,item)=>sum+item.price*item.qty,0);
                    headerBadge.textContent=totalItems;
                    panelCount.textContent=`$${totalPrice.toLocaleString()}`;
                    totalEl.textContent=`$${totalPrice.toLocaleString()}`;
                    if(cart.length===0){
                        listEl.innerHTML=`<div class="empty-cart-msg">Your cart is currently empty.Add pieces from Our Collection above!</div>`;
                        return;
                    }
                    listEl.innerHTML=cart
                    .map(
                        (item,index)=>`
                        <div class="cart-item-item-row">
                        <div class="cart-thump">
                        ${getFurnitureSVG(item.svgType,item.colorHex)}
                        </div>
                        <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-sub">$${item.price.toLocaleString()} &bull; ${item.swatch}</div>
                        </div>
                        <div class="cart-row-controls">
                        <div class="qty-stepper">
                        <button type="button" class="qty-btn" aria-label="Decrease cart quantity" onclick="updateCartItemQty(${index},-1)">&minus;</button>
                        <span class="qty-value">${item.qty}</span>
                        <button type="button" class="qty-btn" aria-label="Increase cart quantity" onclick="updateCartItemQty(${index},1)">+</button>
                        </div>
                        <button type="button" class="remove-item-btn" title="Remove item" aria-label="Remove item" onclick="removeCartItem(${index})">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
                        <path d="M10 11v6M14 11v6"></path>
                        </svg>
                        </button>
                        </div>
                        </div>
                        `
                    )
                    .join("");
                }
                window.updateCartItemQty=function(index,delta){
                    if(!cart[index]) return;
                    cart[index].qty += delta;
                    if(cart[index].qty<=0){
                        cart.splice(index,1);
                    }
                    saveCart();
                    renderCart();
                };
                window.removeCartItem=function(index){
                    const removed=cart.splice(index,1)[0];
                    saveCart();
                    renderCart();
                    if(removed) showToast(`Removed ${removed.name} from cart`);
                };
                //Render Featured Categories Grid
                function renderFeaturedCategories(){
                    const grid=document.getElementById("featuredCatGrid");
                    grid.innerHTML=FEATURED-renderFeaturedCategories.map(
                        (cart)=>`
                        <div class="cat-tile" role="button" tabindex="0" onclick="applyCategoryFilter('${cat.filterCategory}',true)">
                        <div class="cat-tile-art">
                        ${getFurnitureSVG(cat.svgType, cat.color)}
                        </div>
                        `
                    ).join("");
                }
                //Category & Search Filtering
                window.applyCategoryFilter=function(category,scrollToCollection=false){
                    activeCategory=category;
                    document.querySelectorAll(".cat-link").forEach((btn)=>{
                        btn.classList.toggle("active",btn.dataset.category===category);
                    });
                    renderProducts();
                    if(scrollToCollection){
                        document.getElementById("collectionSection").scrollIntoView({behavior:"smooth"});
                    }
                };
                function setupEventListeners(){
                    //Category nav clicks
                    document.getElementById("categoryList").addEventListener("click",(e)=>{
                        const btn=e.target.closest(".cat-link");
                        if(!btn) return;
                        applyCategoryFilter(btn.dataset.category);
                    });
                    //Search input
                    const searchInput=document.getElementById("searchInput");
                    const clearSearchBtn=document.getElementById("clearSearchBtn");
                    searchInput.addEventListener("input",(e)=>{
                        searchQuery=e.target.value;
                        clearSearchBtn.classList.toggle("visible",searchQuery.length>0);
                        renderProducts();
                    });
                    clearSearchBtn.addEventListener("click",()=>{
                        searchQuery="";
                        searchInput.value="";
                        clearSearchBtn.classList.remove("visible");
                        renderProducts();
                    });
                    //Reset buttons
                    const resetAll=()=>{
                        searchQuery="";
                        searchInput.value="";
                        clearSearchBtn.classList.remove("visible");
                        applyCategoryFilter("all");
                    };
                    document.getElementById("viewAllBtn").addEventListener("click",resetAll);
                    document.getElementById("resetEmptyBtn").addEventListener("click",resetAll);
                    document.getElementById("resetFilterLogo").addEventListener("click",resetAll);
                    //Hero & Designer CTAs
                    document.getElementById("heroExploreBtn").addEventListener("click",()=>{
                        applyCategoryFilter("Living Room",true);
                    });
                    document.getElementById("designerExploreBtn").addEventListener("click",()=>{
                        applyCategoryFilter("Deals",true);
                    });
                    //Header Cart Scroll
                    document.getElementById("headerCartBtn").addEventListener("click",()=>{
                        document.getElementById("cartSection").scrollIntoView({behavior:"smooth"});
                    });
                    //Mobile Menu Toggle
                    document.getElementById("mobileMenuBtn").addEventListener("click",()=>{
                        document.getElementById("categoryBar").scrollIntoView({behavior:"smooth"});
                        showToast("Select a room categoryfrom the bar above");
                    });
                    //Clear Cart
                    document.getElementById("clearCartBtn").addEventListener("click",()=>{
                        if(cart.length===0) return;
                        cart=[];
                        saveCart();
                        renderCart();
                        showToast("Shopping cart cleared");
                    });
                    //Checkout Modal
                    const checkoutModal=document.getElementById("checkoutModal");
                    const modalOrderSummary=document.getElementById("modalOrderSummary");
                    document.getElementById("checkoutBtn").addEventListener("click",()=>{
                        if(cart.length===0){
                            showToast("Add at least one item before checking out");
                            return;
                        }
                        const total=cart.reduce((sum,i)=>sum+i.price*i.qty,0);
                        modalOrderSummary.innerHTML=
                        cart
                        .map((i)=>`div style="display:flex;justify-content:space-between;margin-bottom:4px;"><span>${i.qty}&times;${i.name}(${i.swatch})</span><strong>$${(i.price*i.qty).toLocaleString()}</strong></div>`)
                        .join("")+
                        `<hr style="border:none;border-top:1px solid #dfd7c8;margin:8px 0;">`+
                        `<div style="display:flex;justify-content:space-between;font-size:1rem;"><strong>Total Due</strong><strong>$${total.toLocaleString()}</strong></div>`;
                        checkoutModal.hidden=false;
                    });
                    document.getElementById("closeModalBtn").addEventListener("click",()=>{
                        checkoutModal.hidden=true;
                    });
                    checkoutModal.addEventListener("click",(e)=>{
                        if(e.target===checkoutModal)checkoutModal.hidden=true;
                    });
                    document.getElementById("checkoutForm").addEventListener("submit",(e)=>{
                        e.preventDefault();
                        cart=[];
                        saveCart();
                        renderCart();
                        checkoutModal.hidden=true;
                        showToast("Order placed!Thank you for shopping with FurnitureCo.");
                    });
                }
                //Initializa App
                renderHero();
                renderProducts();
                renderProducts();
                renderCart();
                renderFeaturedCategories();
                setupEventListeners();