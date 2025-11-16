import React from 'react';

const tickerData = [
  { name: 'Bitcoin', symbol: 'BTC', price: '68,450.78', change: '+1.25%' },
  { name: 'Ethereum', symbol: 'ETH', price: '3,560.12', change: '-0.58%' },
  { name: 'Solana', symbol: 'SOL', price: '151.43', change: '+3.10%' },
  { name: 'Dogecoin', symbol: 'DOGE', price: '0.1589', change: '-2.75%' },
  { name: 'Cardano', symbol: 'ADA', price: '0.4567', change: '+0.90%' },
  { name: 'XRP', symbol: 'XRP', price: '0.5211', change: '+0.21%' },
  { name: 'Tether', symbol: 'USDT', price: '1.00', change: '+0.01%' },
  { name: 'BNB', symbol: 'BNB', price: '598.50', change: '-1.15%' },
];

const TickerItem: React.FC<{ item: typeof tickerData[0] }> = ({ item }) => {
  const isPositive = item.change.startsWith('+');
  return (
    <div className="flex items-center space-x-3 mx-6 flex-shrink-0">
      <span className="font-bold text-text-primary-light dark:text-text-primary-dark">{item.symbol}</span>
      <span className="text-sm text-text-secondary-light dark:text-text-secondary-dark">${item.price}</span>
      <span className={`text-sm font-semibold ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
        {item.change}
      </span>
    </div>
  );
};

const Ticker: React.FC = () => {
  const extendedData = [...tickerData, ...tickerData]; // Duplicate for seamless loop

  return (
    <div className="bg-surface-light dark:bg-surface-dark border-b border-gray-200 dark:border-gray-700 w-full overflow-hidden py-2">
      <div className="animate-scroll flex">
        {extendedData.map((item, index) => (
          <TickerItem key={`${item.symbol}-${index}`} item={item} />
        ))}
      </div>
    </div>
  );
};

export default Ticker;