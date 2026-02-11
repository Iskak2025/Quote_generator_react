import React, { useState } from 'react';
import './QuoteGenerator.css';

const QuoteGenerator = () => {
    const [quote, setQuote] = useState({ 
        text: 'Click the button to get a quote...', 
        author: 'Author' 
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const apiKey = "4Re1NEI5kNbmIoOIc5jhfA==2TMRQh4gemoi7kT0"; // In production, use env variables
    const apiURL = "https://api.api-ninjas.com/v2/randomquotes";

    const getQuote = async () => {
        try {
            setLoading(true);
            setError(null);
            
            const response = await fetch(apiURL, {
                headers: { "X-Api-Key": apiKey }
            });
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const data = await response.json();
            
            if (data && data.length > 0) {
                setQuote({ text: data[0].quote, author: data[0].author });
            } else {
                throw new Error('No quote data');
            }
        } catch (err) {
            console.error(err);
            setError("An error occurred. Please try again.");
            setQuote(prev => ({ ...prev, text: "An error occurred. Please try again.", author: "" }));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="wrapper">
            <h1 className="title">Random Quote Generator</h1>

            <div className="card">
                <i className="fa-solid fa-quote-left quote-icon left"></i>
                <p 
                    className={`quote-text ${loading ? 'loading' : ''}`}
                    key={quote.text} // Triggers animation on change
                >
                    {quote.text}
                </p>
                <i className="fa-solid fa-quote-right quote-icon right"></i>

                <p className="quote-author">~ {quote.author}</p>

                <button 
                    className="btn" 
                    onClick={getQuote}
                    disabled={loading}
                >
                    {loading ? 'Loading...' : 'New quote'}
                </button>
            </div>
        </div>
    );
};

export default QuoteGenerator;
