import React, { Component } from 'react';


import Navbar from "./components/navbar";
import Product from "./components/product";
import ShoppingCart from './components/shopping-cart';


class App extends Component {
    state = { 
        items: []
     } 


    addItem = (amount, title, price) => {
        let currentItems = this.state.items;

        let existingItem = this.state.items.find(item => item.title == title);
        if (existingItem) {
            existingItem.amount++;
        } else {
            currentItems.push ({
                amount,
                title,
                price
            });
        }
        this.setState ({items: currentItems})
        console.log(this.state);
    }


    render() { 
        return (
            <React.Fragment>
                <Navbar />
                <div className='content-window'>
                    <div className='product-container-row'>
                        <Product onAdd={() => this.addItem(1, 'Tomaten', 1.99)} title="Tomaten" description="Reife Tomaten" buttonText="In den Warenkorb" imgSrc="Tomaten.jpg" />
                        <Product onAdd={() => this.addItem(1, 'Äpfel', 2.99)}  title="Äpfel" description="Süße Äpfel" buttonText="In den Warenkorb" imgSrc="Apfel.jpg" />
                        <Product onAdd={() => this.addItem(1, 'Bananen', 1.99)}  title="Bananen" description="Reife Bananen" buttonText="In den Warenkorb" imgSrc="Bananen.jpg" />
                    </div>
                    <ShoppingCart items={this.state.items} />
                </div>
            </React.Fragment>
        );
    }
}
 
export default App;
