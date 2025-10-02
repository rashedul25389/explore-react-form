import React, { useState } from 'react';

const ProductForm = ({ handleAddProduct }) => {
    const [error, setError] = useState('');
    const handleProductSubmit = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const price = e.target.price.value;
        const quantity = e.target.quantity.value;
        // console.log(newProduct);

        // Product Validation
        if (name.length === 0) {
            setError('Please Provide a produt name');
            return;
        } else if (price.length === 0) {
            setError('Please provide a price');
            return;
        } else if (price < 0) {
            setError('Price can not be negetive');
            return;
        } else if (quantity < 1) {
            setError('Quantity can not be less the 1');
            return;
        } else {
            setError('');
        }
        const newProduct = { name, price, quantity };
        handleAddProduct(newProduct);
    };
    return (
        <div>
            <h3>Add a Product</h3>
            <form
                onSubmit={handleProductSubmit}
                className="flex flex-col gap-5 items-center">
                <input
                    type="text"
                    name="name"
                    placeholder="Product Name"
                    className="border rounded-xl px-2 py-1 mr-1 w-full"
                />
                <input
                    type="text"
                    name="price"
                    placeholder="Product Price"
                    className="border rounded-xl px-2 py-1 mr-1 w-full"
                />
                <input
                    type="text"
                    name="quantity"
                    placeholder="Product Quantity"
                    className="border rounded-xl px-2 py-1 mr-1 w-full"
                />

                <input
                    type="submit"
                    value="Submit"
                    className="border rounded-xl px-2 py-1 mr-1 w-fit"
                />
            </form>
            <p className="text-red-500">{error}</p>
        </div>
    );
};

export default ProductForm;
