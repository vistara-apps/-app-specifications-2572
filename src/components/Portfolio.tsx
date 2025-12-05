import { Wallet, TrendingUp, ArrowUpRight, ArrowDownRight, DollarSign } from 'lucide-react';

export default function Portfolio() {
  const assets = [
    { symbol: 'ETH', name: 'Ethereum', balance: '2.45', value: '$4,890.00', change: '+5.2%', trend: 'up' },
    { symbol: 'USDC', name: 'USD Coin', balance: '5,000', value: '$5,000.00', change: '0.0%', trend: 'neutral' },
    { symbol: 'MATIC', name: 'Polygon', balance: '1,250', value: '$1,125.00', change: '+3.8%', trend: 'up' },
    { symbol: 'ARB', name: 'Arbitrum', balance: '850', value: '$1,443.50', change: '-1.2%', trend: 'down' },
  ];

  const transactions = [
    { type: 'Trading Bot Profit', amount: '+$124.50', time: '2 hours ago', status: 'success' },
    { type: 'DeSci Reward', amount: '+$45.32', time: '5 hours ago', status: 'success' },
    { type: 'Bot Allocation', amount: '-$2,000.00', time: '1 day ago', status: 'neutral' },
    { type: 'DeSci Reward', amount: '+$38.75', time: '2 days ago', status: 'success' },
  ];

  const totalValue = assets.reduce((sum, asset) => {
    return sum + parseFloat(asset.value.replace(/[$,]/g, ''));
  }, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">Portfolio</h2>
        <p className="text-text-secondary text-sm sm:text-base">Track your assets and performance</p>
      </div>

      {/* Total Value Card */}
      <div className="glass-card p-6 sm:p-8 rounded-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <Wallet className="w-5 h-5 text-text-secondary" />
            <span className="text-sm text-text-secondary">Total Portfolio Value</span>
          </div>
          <div className="text-3xl sm:text-4xl font-bold mb-2">
            ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="flex items-center gap-2 text-success">
            <ArrowUpRight className="w-4 h-4" />
            <span className="text-sm font-medium">+12.5% this month</span>
          </div>
        </div>
      </div>

      {/* Assets Grid */}
      <div>
        <h3 className="text-xl font-semibold mb-4">Your Assets</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {assets.map((asset) => (
            <div key={asset.symbol} className="glass-card p-4 sm:p-6 rounded-xl hover:shadow-glow transition-all">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
                      <DollarSign className="w-4 h-4 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-semibold">{asset.symbol}</h4>
                      <p className="text-xs text-text-secondary">{asset.name}</p>
                    </div>
                  </div>
                </div>
                <div className={`flex items-center gap-1 text-xs font-medium ${
                  asset.trend === 'up' ? 'text-success' : asset.trend === 'down' ? 'text-error' : 'text-text-secondary'
                }`}>
                  {asset.trend === 'up' ? (
                    <ArrowUpRight className="w-3 h-3" />
                  ) : asset.trend === 'down' ? (
                    <ArrowDownRight className="w-3 h-3" />
                  ) : null}
                  <span>{asset.change}</span>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">Balance</span>
                  <span className="font-medium">{asset.balance}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">Value</span>
                  <span className="font-semibold">{asset.value}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="glass-card p-6 rounded-xl">
        <h3 className="text-xl font-semibold mb-4">Recent Transactions</h3>
        <div className="space-y-3">
          {transactions.map((tx, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-surface/60 rounded-lg hover:bg-surface/80 transition-colors">
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${
                  tx.status === 'success' ? 'bg-success' : 'bg-text-secondary'
                }`}></div>
                <div>
                  <p className="text-sm font-medium">{tx.type}</p>
                  <p className="text-xs text-text-secondary">{tx.time}</p>
                </div>
              </div>
              <span className={`font-semibold ${
                tx.amount.startsWith('+') ? 'text-success' : 'text-text'
              }`}>
                {tx.amount}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Performance Chart Placeholder */}
      <div className="glass-card p-6 rounded-xl">
        <h3 className="text-xl font-semibold mb-4">Performance Overview</h3>
        <div className="h-64 flex items-center justify-center bg-surface/40 rounded-lg border border-white/10">
          <div className="text-center">
            <TrendingUp className="w-12 h-12 text-accent mx-auto mb-3 opacity-50" />
            <p className="text-text-secondary">Chart visualization coming soon</p>
          </div>
        </div>
      </div>
    </div>
  );
}