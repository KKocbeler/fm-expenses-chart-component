import { useEffect, useState } from 'react';
import './App.scss'
import data from "./data/data.json";

type DataType = {
    day: string;
    amount: number;
}

function App() {
    const [statistics, setStatistics] = useState<DataType[]>();

    useEffect(() => {
        if(!data) return;

        setStatistics(data);
    }, [])

    return (
<main>
    <section className="card">
        <header className="card__header">
            <div className="card__balance">
                <h1>My Balance</h1>
                <p>$921.48</p>
            </div>
            <div className="card__logo">
                <img src="/images/logo.svg" alt="Brand logo" loading="lazy" />
            </div>
        </header>
        <section className="card__content">
            <h2>Spending - Last 7 Days</h2>
            <ul className="card__chart-list">
                {statistics?.map(statistic => (
                <li key={statistic.day} className="card__chart-item">
                    <div 
                        className={`card__chart-bar ${statistic.day === "wed" ? "blue" : ""}`} 
                        style={{height: `${statistic.amount / 6}rem` }}
                    >
                        <div className="card__bar-hover">${statistic.amount}</div>
                    </div>
                    <p className="card__chart-day">{statistic.day}</p>
                </li>
                ))}
            </ul>
            <footer className="card__footer">
                <div className="card__total">
                    <span className="card__total-label">Total this month</span>
                    <div className="card__total-wrapper">
                        <p className="card__total-amount">$478.33</p>
                        <div className="card__comparison">
                            <span>+2.4%</span>
                            <p>from last month</p>
                        </div>
                    </div>
                </div>
            </footer>
        </section>
    </section>
    </main>

    )
}

export default App
