import React, { Component } from 'react';


import Navbar from "./components/navbar";
import Product from "./components/product";
import ShoppingCart from './components/shopping-cart';


class App extends Component {
    state = {  } 
    render() { 
        return (
            <React.Fragment>
                <Navbar />
                <div className='content-window'>
                    <div className='product-container-row'>
                        <Product title="Tomaten" description="Reife Tomaten" buttonText="In den Warenkorb" imgSrc="../assets/img/" />
                        <Product title="Äpfel" description="Süße Äpfel" buttonText="In den Warenkorb" />
                        <Product title="Bananen" description="Reife Bananen" buttonText="In den Warenkorb" />
                    </div>
                    <ShoppingCart />
                </div>
            </React.Fragment>
        );
    }
}
 
export default App;
