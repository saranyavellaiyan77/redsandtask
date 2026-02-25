"use client";

import React, { useState, useEffect } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [titles, setTitles] = useState<string[]>([]);

  const [coins, setCoins] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false"
    )
      .then((res) => res.json())
      .then((data) => setCoins(data))
      .catch((err) => console.error(err));
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTitles([...titles, title]);
    setTitle("");
  };

  const filteredCoins = coins.filter(
    (coin) =>
      coin.name.toLowerCase().includes(search.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col items-center justify-start p-4 bg-gray-100 dark:bg-gray-900">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">
        Crypto Tracker
      </h2>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row gap-2 mb-4 w-full max-w-md"
      >
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter title..."
          required
          className="px-4 py-2 rounded border border-gray-400 focus:outline-none dark:bg-gray-800 dark:text-white dark:border-gray-600 flex-1"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600 dark:bg-blue-700 dark:hover:bg-blue-600"
        >
          Submit
        </button>
      </form>

      <ul className="w-full max-w-md mb-6">
        {titles.map((t, i) => (
          <li
            key={i}
            className="p-2 bg-gray-200 dark:bg-gray-700 rounded mb-2"
          >
            {t}
          </li>
        ))}
      </ul>

      <input
        type="text"
        placeholder="Search coins..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="px-4 py-2 rounded border border-gray-400 focus:outline-none dark:bg-gray-800 dark:text-white dark:border-gray-600 w-full max-w-md mb-4"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-5xl">
        {filteredCoins.slice(0, 9).map((coin) => (
          <div
            key={coin.id}
            className="p-4 rounded shadow bg-white dark:bg-gray-800"
          >
            <h3 className="font-bold text-lg flex items-center mb-2">
              <img
                src={coin.image}
                alt={coin.name}
                className="w-6 h-6 inline mr-2"
              />
              {coin.name} ({coin.symbol.toUpperCase()})
            </h3>
            <p>Price: ${coin.current_price.toLocaleString()}</p>
            <p>Market Cap: ${coin.market_cap.toLocaleString()}</p>
            <p
              className={
                coin.price_change_24h > 0 ? "text-green-500" : "text-red-500"
              }
            >
              24h Change: {coin.price_change_24h.toFixed(2)}%
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;