import React, { Component } from 'react';


import Navbar from "./components/navbar";
import Product from "./components/product";
import ShoppingCart from './components/shopping-cart';


class App extends Component {
    state = { 
        items: []
     } 


    addItem = (amaount, title, price) => {
        let currentItems = this.state.items;
        currentItems.push ({
            amaount,
            title,
            price
        });
        this.setState ({items: currentItems})
        console.log(this.state);
    }


    render() { 
        return (
            <React.Fragment>
                <Navbar />
                <div className='content-window'>
                    <div className='product-container-row'>
                        <Product onAdd={() => this.addItem(1, 'Tomaten', 1.99)} title="Tomaten" description="Reife Tomaten" buttonText="In den Warenkorb" imgSrc="../assets/img/" />
                        <Product onAdd={() => this.addItem(1, 'Äpfel', 2.99)}  title="Äpfel" description="Süße Äpfel" buttonText="In den Warenkorb" />
                        <Product onAdd={() => this.addItem(1, 'Bananen', 1.99)}  title="Bananen" description="Reife Bananen" buttonText="In den Warenkorb" />
                    </div>
                    <ShoppingCart />
                </div>
            </React.Fragment>
        );
    }
}
 
export default App;
