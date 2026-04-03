let container=document.getElementById("product");
fetch("https://fakestoreapi.com/products")
 .then(res=>res.json())
 .then(prod=>{
    prod.forEach(item=>{
      container.innerHTML+=`
      <div class="box-container">
        <img src="${item.image}" id="box-image">
        <div class="box-product">${item.title}</div>
        <div class="bottom">
        <div class="box-price">₹${item.price}</div>
        <button class="btn">Add to cart</button>
        </div>
     </div>
      `;
    });
})
.catch(err => {
    console.log(err);

    document.getElementById("product").innerHTML =
        "<p style='color:red; text-align:center;'>Failed to load products</p>";
});
