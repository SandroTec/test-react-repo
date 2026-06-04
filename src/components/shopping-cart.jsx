import React, { Component } from 'react';

class ShoppingCart extends Component {
    state = { 
        items : [
            {
                amount: 2,
                title: 'Tomaten',
                price: 4.99
            },
            {
                amount: 1,
                title: 'Banane',
                price: 1.99
            },
    ]
     } 
    render() { 
        return (
            <div className='shopping-cart-container'>
                <h2>Warenkorb</h2>
                {this.state.items.map(item => {
                    return (
                        <div key={item.title}>
                            {item.amount}x {item.title} -- {item.price} $
                        </div>
                    );
                })}
            </div>
        );
    }
}
 
export default ShoppingCart;