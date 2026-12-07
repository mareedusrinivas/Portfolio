import React, { useEffect, useState } from 'react';

const Typewriter = ({
    phrases,
    typeSpeed = 55,
    deleteSpeed = 30,
    holdTime = 1800,
    loop = phrases.length > 1,
}) => {
    const [index, setIndex] = useState(0);
    const [text, setText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        if (!phrases.length) return undefined;

        const phrase = phrases[index % phrases.length];
        let timeout;

        if (!isDeleting && text === phrase) {
            if (!loop) return undefined;
            timeout = setTimeout(() => setIsDeleting(true), holdTime);
        } else if (isDeleting && text === '') {
            timeout = setTimeout(() => {
                setIsDeleting(false);
                setIndex((current) => (current + 1) % phrases.length);
            }, 220);
        } else {
            timeout = setTimeout(
                () => {
                    setText(phrase.slice(0, text.length + (isDeleting ? -1 : 1)));
                },
                isDeleting ? deleteSpeed : typeSpeed
            );
        }

        return () => clearTimeout(timeout);
    }, [text, isDeleting, index, phrases, typeSpeed, deleteSpeed, holdTime, loop]);

    return (
        <span className="inline-flex min-h-[1.25rem] items-center">
            <span aria-hidden="true">{text}</span>
            <span className="sr-only">{phrases.join(', ')}</span>
            <span className="typewriter-caret" aria-hidden="true"></span>
        </span>
    );
};

export default Typewriter;
