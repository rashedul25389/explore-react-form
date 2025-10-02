import React from 'react';

const SImpleForm = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(e.target.name.value);
        console.log(e.target.email.value);
    };
    return (
        <div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    className="border rounded-xl px-2 py-1 mr-1"
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    className="border rounded-xl px-2 py-1 mr-1"
                />
                <input
                    type="submit"
                    value="Submit"
                    className="border rounded-xl px-2 py-1 mr-1"
                />
            </form>
        </div>
    );
};

export default SImpleForm;
