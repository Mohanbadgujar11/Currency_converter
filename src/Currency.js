import { useState } from "react"
import "./Currency.css"

// Data for the informational section
const currencyInfo = {
    USD: { name: "United States Dollar", fact: "The US dollar is the world's most dominant reserve currency." },
    INR: { name: "Indian Rupee", fact: "The symbol for the Indian Rupee (₹) was designed by Udaya Kumar Dharmalingam and adopted in 2010." },
    EUR: { name: "Euro", fact: "The Euro is the official currency of 20 of the 27 member states of the European Union." },
    JPY: { name: "Japanese Yen", fact: "The word 'yen' means 'round object' in Japanese." },
    GBP: { name: "British Pound", fact: "The pound sterling is the oldest currency in the world still in use." },
    AUD: { name: "Australian Dollar", fact: "Australian banknotes are made of polymer, making them waterproof and durable." },
    CAD: { name: "Canadian Dollar", fact: "The Canadian one-dollar coin is commonly called the 'Loonie' because of the loon on its back." },
    CHF: { name: "Swiss Franc", fact: "The Swiss Franc is the only currency in the world that is still based on a gold reserve." },
    CNY: { name: "Chinese Yuan", fact: "The basic unit of the Yuan is the renminbi (RMB), which means 'the people's currency'." },
    SEK: { name: "Swedish Krona", fact: "The name 'Krona' means 'crown' in Swedish." },
    NZD: { name: "New Zealand Dollar", fact: "Often called the 'Kiwi' dollar, it was one of the first to be decimalized in 1967." },
    MXN: { name: "Mexican Peso", fact: "The '$' sign was first used for the Mexican Peso before it was used for the US Dollar." },
    SGD: { name: "Singapore Dollar", fact: "Singapore's currency features micro-printing of the national anthem on the $1000 note." },
    HKD: { name: "Hong Kong Dollar", fact: "The Hong Kong Dollar is the 9th most traded currency in the world." },
    NOK: { name: "Norwegian Krone", fact: "The name 'Krone' also means 'crown', similar to other Scandinavian currencies." },
    KRW: { name: "South Korean Won", fact: "The won is the only currency in the world that has no smaller subunit." },
    TRY: { name: "Turkish Lira", fact: "The Turkish Lira has been revalued several times, with the 'New Lira' introduced in 2005." },
    RUB: { name: "Russian Ruble", fact: "The ruble is the second-oldest currency still in circulation, after the Pound Sterling." },
    BRL: { name: "Brazilian Real", fact: "The name 'Real' means 'royal' in Portuguese." },
    ZAR: { name: "South African Rand", fact: "The Rand is named after the Witwatersrand, the ridge upon which Johannesburg is built and where most of South Africa's gold deposits were found." },
    AED: { name: "United Arab Emirates Dirham", fact: "The name 'Dirham' derives from the Greek word 'Drachma', literally meaning 'handful'." },
    SAR: { name: "Saudi Riyal", fact: "The word 'Riyal' is derived from the Spanish 'real', which means 'royal'." }
};

// We can expand the list of currencies here
const currencyOptions = Object.keys(currencyInfo);

export function Currency() {
    const [fromCurrency, setFromCurrency] = useState('USD')
    const [toCurrency, setToCurrency] = useState('INR')
    const [amount, setAmount] = useState(1)
    const [result, setResult] = useState('')
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const convert = async () => {
        if (!amount || amount <= 0) {
            setResult('');
            return;
        }
        setIsLoading(true);
        setError('');
        setResult('');

        try {
            const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`);
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            const data = await response.json();
            const rate = data.rates[toCurrency];
            if (!rate) {
                throw new Error(`Conversion rate for ${toCurrency} not found.`);
            }
            const convertedAmount = (rate * amount).toFixed(2);
            setResult(`${amount} ${fromCurrency} = ${convertedAmount} ${toCurrency}`);
        } catch (err) {
            setError('Failed to fetch conversion rate. Please try again later.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleFormSubmit = (e) => {
        e.preventDefault(); // Prevent form from reloading the page
        convert();
    };

    return <>
        <div className="main">
            <h1>Currency Converter</h1>
            <form name="form" onSubmit={handleFormSubmit}>
                <div className="form-group">
                    <label htmlFor="amount">Amount</label>
                    <input id="amount" type="number" name="amount" value={amount} min="0" onChange={(e) => setAmount(e.target.value)} />
                </div>
                <div className="form-group">
                    <label htmlFor="from-currency">From</label>
                    <select id="from-currency" name="from" value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)} aria-label="From Currency">
                        {currencyOptions.map(currency => <option key={currency} value={currency}>{currency}</option>)}
                    </select>
                </div>
                <div className="form-group">
                    <label htmlFor="to-currency">To</label>
                    <select id="to-currency" name="to" value={toCurrency} onChange={(e) => setToCurrency(e.target.value)} aria-label="To Currency">
                        {currencyOptions.map(currency => <option key={currency} value={currency}>{currency}</option>)}
                    </select>
                </div>
                <button type="submit" disabled={isLoading}>Convert</button>
            </form>
            <div id="result" aria-live="polite">
                {isLoading && <p>Converting...</p>}
                {error && <p style={{ color: 'red', fontSize: '1rem' }}>{error}</p>}
                {result && !isLoading && <h1>{result}</h1>}
            </div>
        </div>
        <div className="info-section">
            <h2>About the Currencies</h2>
            <div className="info-card">
                <h3>{currencyInfo[fromCurrency].name} ({fromCurrency})</h3>
                <p>{currencyInfo[fromCurrency].fact}</p>
            </div>
            <div className="info-card">
                <h3>{currencyInfo[toCurrency].name} ({toCurrency})</h3>
                <p>{currencyInfo[toCurrency].fact}</p>
            </div>
        </div>
    </>
}