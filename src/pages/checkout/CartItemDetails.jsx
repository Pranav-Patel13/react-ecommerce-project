import axios from "axios";
import { formatMoney } from "../../utils/money";
import { useState } from "react";

export function CartItemDetails({ cartItem, loadCart }) {
  const [showUpdate,setShowUpdate] = useState(true);
  const [showChangeQuantity, setShowChangedQuantity] = useState(false);
  const [updatedQuantity, setUpdatedQuantity] = useState(1);

  const deleteCartItem = async ()=>{
    await axios.delete(`/api/cart-items/${cartItem.productId}`);
    await loadCart();
  }
  const updateCartItem = async()=>{
    setShowUpdate(false);
    setShowChangedQuantity(true);
    await loadCart();
  }
  const saveCartItem = async ()=>{
    setShowUpdate(true);
    setShowChangedQuantity(false);
    await axios.put(`/api/cart-items/${cartItem.productId}`,{
      quantity:updatedQuantity
    });
    await loadCart();
  }
  const getUpdatedQuantity = (event)=>{
    setUpdatedQuantity(Number(event.target.value));
  }
  const saveCartItemUsingKey = async(event)=>{
    console.log(event.key);
    
    if (event.key === 'Enter') {
      setShowUpdate(true);
      setShowChangedQuantity(false);
      await axios.put(`/api/cart-items/${cartItem.productId}`,{
        quantity:updatedQuantity
      });
      await loadCart();
    }else if(event.key === 'Escape'){
      setShowUpdate(true);
      setShowChangedQuantity(false);
    }
  };
    // console.log('clicked');
    
    // await axios.put(`/api/cart-items/${cartItem.productId}`,{
    //   quantity : cartItem.quantity
    // });
    // await loadCart();

  return (
    <>
      <img className="product-image"
        src={cartItem.product.image} />

      <div className="cart-item-details">
        <div className="product-name">
          {cartItem.product.name}
        </div>
        <div className="product-price">
          {formatMoney(cartItem.product.priceCents)}
        </div>
        <div className="product-quantity">
          <span>
            Quantity: <span className="quantity-label">{cartItem.quantity}</span>
          </span>
          {showUpdate && <span className="update-quantity-link link-primary"
            onClick={updateCartItem}>
            Update
          </span>}
          {showChangeQuantity && 
          <>
            <input type="number" className="input-quantity-link" onChange={getUpdatedQuantity}
            onKeyDown={saveCartItemUsingKey}
            placeholder="insert quantity"
            />
            <span className="update-quantity-link link-primary"
              onClick={saveCartItem}
            >
              Save
            </span>
          </>}
          <span className="delete-quantity-link link-primary"
            onClick={deleteCartItem}>
            Delete
          </span>
        </div>
      </div>
    </>
  );
}