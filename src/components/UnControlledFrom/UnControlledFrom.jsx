import React, { useRef } from 'react';

const UnControlledFrom = () => {
    const emailRef = useRef('');
    const passwordRef = useRef('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const email = emailRef.current.value;
        const password = passwordRef.current.value;
        console.log(email, password);
    };
    return (
        <div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <input
                    ref={emailRef}
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    className="border rounded-xl px-2 py-1 mr-1 w-full"
                />
                <input
                    ref={passwordRef}
                    type="password"
                    name="password"
                    placeholder="Password"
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

export default UnControlledFrom;
