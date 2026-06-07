import React, { Component } from 'react';

class ShoppingCart extends Component {
    state = { 
        
     } 
    render() { 
        return (
            <div className='shopping-cart-container'>
                <h2>Warenkorb</h2>
                {this.props.items.map(item => {
                    return (
                        <div key={item.title}>
                            {item.amount} x {item.title} -- {item.price} $
                        </div>
                    );
                })}
            </div>
        );
    }
}
 
export default ShoppingCart;