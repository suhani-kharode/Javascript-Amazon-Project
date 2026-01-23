// First we save the data
// Generate the HTML ans display the html
// Make it functional
// Make it interactive

import { products } from "../data/products.js";
import {cartItems} from "../data/cart.js";
//  syntax : import { variable}  from "filePath";  

let html='';
products.forEach((product) =>{

   html += `<div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${product.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="images/ratings/rating-${product.rating.stars*10}.png">
            <div class="product-rating-count link-primary">
             ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
            $${(product.priceCents/100).toFixed(2)}
          </div>

          <div class="product-quantity-container">
            <select>
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>

          <div class="added-to-cart">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart"

          data-product-id="${product.id}"
        
          >
            Add to Cart
          </button>
        </div>`;

});
     

document.querySelector(".js-products-grid").innerHTML = html;


//save the cart item data
const buttons = document.querySelectorAll(".js-add-to-cart");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const productId = button.dataset.productId;

    let matchingItem;

    cartItems.forEach((item) => {
      if(item.productId === productId) {
        matchingItem = item;
      }
    });

    if (matchingItem) { //Check whether the item is exist in the cart or not and if yes then increase the quuantity by 1
      matchingItem.quantity += 1;
    } else {
      cartItems.push({
        productId,    // productId from cartItem and productId from data  , shortHand property used u.e. productId : productId
        quantity: 1
      });
    }
updateCartQuantity();  // make icon functional
  });
});+

///make the cart icon functional

function updateCartQuantity(){
let cartQuantity = 0;
cartItems.forEach((item)=> {
cartQuantity += item.quantity;
});
document.querySelector(".js-cart-quantity").innerHTML=cartQuantity;
console.log(cartQuantity);
};


//dataset/ data attribute : allows u to save your data inside ur html elements as attributes
//purpose of data attribute is that it lets us attach any information to the html elemets



