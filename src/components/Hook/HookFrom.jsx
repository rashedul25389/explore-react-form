import React from 'react';
import UseInputField from '../Hooks/UseInputField';

const HookFrom = () => {
    const [name, nameOnChange] = UseInputField('');
    const [email, emailOnChange] = UseInputField('');
    const [password, passwordOnChange] = UseInputField('');
    
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('submit', name, email, password);
    };
    return (
        <div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <input
                    onChange={nameOnChange}
                    defaultValue={name}
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    className="border rounded-xl px-2 py-1 mr-1 w-full"
                />
                <input
                    onChange={emailOnChange}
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
                    onChange={passwordOnChange}
                    defaultValue={password}
                    className="border rounded-xl px-2 py-1 mr-1 w-full"
                />
                <input
                    type="submit"
                    value="Submit"
                    className="border rounded-xl px-2 py-1 mr-1 w-fit"
                />
            </form>
        </div>
    );
};

export default HookFrom;
