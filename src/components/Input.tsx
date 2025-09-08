import React, { useState, useEffect } from 'react';

function InputField () {
    const [name, setName] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [displayedName, setDisplayedName] = useState('');

    useEffect(() => {
        if (submitted && displayedName.length < name.length) {
            const timeout = setTimeout(() => {
                setDisplayedName(name.slice(0, displayedName.length + 1));
            }, 100); // Adjust speed here (ms)
            return () => clearTimeout(timeout);
        }
    }, [submitted, displayedName, name]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setName(e.target.value);
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitted(true);
        setDisplayedName(''); // Reset animation if resubmitted
    };

    return (
        <div>
            {!submitted ? (
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Enter your name here"
                        value={name}
                        onChange={handleChange}
                    />
                    <input type="submit" value="Submit" />
                </form>
            ) : (
                <h2>Hello, {displayedName + '!'}</h2>
            )}
        </div>
    );
}

export default InputField;