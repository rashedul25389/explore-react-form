import React, { useState } from 'react';

const ControlledField = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(name, email, password);
        if (password.length < 6) {
            setError('minimum six charecters nedeed');
        } else {
            setError('');
        }
    };

    const handleNameChange = (e) => {
        setName(e.target.value);
    };
    const handleEmailChange = (e) => {
        setEmail(e.target.value);
    };
    const handlePasswordOnChange = (e) => {
        console.log(e.target.value);
        setPassword(e.target.value);
        // if (password.length < 6) {
        //     setError('minimum six charecters nedeed');
        // } else {
        //     setError('');
        // }
    };

    return (
        <div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <input
                    onChange={handleNameChange}
                    defaultValue={name}
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    className="border rounded-xl px-2 py-1 mr-1 w-full"
                />
                <input
                    onChange={handleEmailChange}
                    defaultValue={email}
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    className="border rounded-xl px-2 py-1 mr-1 w-full"
                />
                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handlePasswordOnChange}
                    defaultValue={password}
                    className="border rounded-xl px-2 py-1 mr-1 w-full"
                />
                <input
                    type="submit"
                    value="Submit"
                    className="border rounded-xl px-2 py-1 mr-1 w-fit"
                />
            </form>
            <p className="text-red-500">
                <small>{error}</small>
            </p>
        </div>
    );
};

export default ControlledField;
