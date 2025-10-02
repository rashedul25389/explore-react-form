import React from 'react';

const FromAction = () => {
    const handleFromAction = (formData) => {
        console.log(formData.get('name'));
        console.log(formData.get('email'));
    };
    return (
        <div>
            <form action={handleFromAction} className="flex flex-col gap-5">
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

export default FromAction;
