import React, { useEffect, useRef, useState } from 'react';

const SplitText = ({ text, className = '', stagger = 22, delay = 0 }) => {
    const ref = useRef(null);
    const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined');

    useEffect(() => {
        const element = ref.current;
        if (!element || typeof IntersectionObserver === 'undefined') return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.2 }
        );

        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    let counter = 0;
    const words = text.split(' ');

    return (
        <span
            ref={ref}
            aria-hidden="true"
            className={`split-text ${visible ? 'is-visible' : ''} ${className}`}
        >
            {words.map((word, wordIndex) => (
                <span className="split-word" key={`${word}-${wordIndex}`}>
                    {Array.from(word).map((character) => {
                        const charDelay = delay + counter * stagger;
                        counter += 1;
                        return (
                            <span
                                key={`${character}-${counter}`}
                                className="split-char"
                                style={{ transitionDelay: `${charDelay}ms` }}
                            >
                                {character}
                            </span>
                        );
                    })}
                    {wordIndex < words.length - 1 && (
                        <span className="split-space" aria-hidden="true">
                            &nbsp;
                        </span>
                    )}
                </span>
            ))}
        </span>
    );
};

export default SplitText;
