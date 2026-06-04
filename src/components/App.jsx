import React, { Component } from 'react';


import Navbar from "./navbar";
import Product from "./product";


class App extends Component {
    state = {  } 
    render() { 
        return (
            <React.Fragment>
                <Navbar />
                <div className='product-container-row'>
                    <Product title="Tomaten" description="Reife Tomaten" buttonText="In den Warenkorb" imgSrc="../" />
                    <Product title="Äpfel" description="Süße Äpfel" buttonText="In den Warenkorb" />
                    <Product title="Bananen" description="Reife Bananen" buttonText="In den Warenkorb" />
                </div>
            </React.Fragment>
        );
    }
}
 
export default App;
