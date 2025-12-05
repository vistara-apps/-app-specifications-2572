import { useState } from 'react';
import { Bot, Plus, Play, Pause, TrendingUp, Settings, Zap } from 'lucide-react';

interface TradingBot {
  id: string;
  name: string;
  strategy: string;
  status: 'active' | 'paused' | 'stopped';
  allocation: string;
  performance: string;
  trades: number;
  winRate: string;
}

export default function TradingBots() {
  const [bots, setBots] = useState<TradingBot[]>([
    {
      id: '1',
      name: 'Momentum Pro',
      strategy: 'Trend Following',
      status: 'active',
      allocation: '$5,000',
      performance: '+24.5%',
      trades: 127,
      winRate: '68%',
    },
    {
      id: '2',
      name: 'Arbitrage Hunter',
      strategy: 'Cross-Exchange Arbitrage',
      status: 'active',
      allocation: '$3,500',
      performance: '+18.2%',
      trades: 89,
      winRate: '72%',
    },
    {
      id: '3',
      name: 'DCA Master',
      strategy: 'Dollar Cost Averaging',
      status: 'paused',
      allocation: '$2,000',
      performance: '+12.8%',
      trades: 45,
      winRate: '65%',
    },
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newBot, setNewBot] = useState({
    name: '',
    strategy: 'trend-following',
    allocation: '',
  });

  const toggleBotStatus = (id: string) => {
    setBots(bots.map(bot => {
      if (bot.id === id) {
        return {
          ...bot,
          status: bot.status === 'active' ? 'paused' : 'active',
        };
      }
      return bot;
    }));
  };

  const createBot = () => {
    if (!newBot.name || !newBot.allocation) return;

    const bot: TradingBot = {
      id: Date.now().toString(),
      name: newBot.name,
      strategy: newBot.strategy === 'trend-following' ? 'Trend Following' : 
                newBot.strategy === 'arbitrage' ? 'Cross-Exchange Arbitrage' : 'Dollar Cost Averaging',
      status: 'paused',
      allocation: `$${newBot.allocation}`,
      performance: '+0.0%',
      trades: 0,
      winRate: '0%',
    };

    setBots([...bots, bot]);
    setShowCreateModal(false);
    setNewBot({ name: '', strategy: 'trend-following', allocation: '' });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">AI Trading Bots</h2>
          <p className="text-text-secondary text-sm sm:text-base">Automated trading strategies powered by AI</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-primary flex items-center gap-2 w-full sm:w-auto justify-center"
        >
          <Plus className="w-5 h-5" />
          <span>Create Bot</span>
        </button>
      </div>

      {/* Bots Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {bots.map((bot) => (
          <div key={bot.id} className="glass-card p-6 rounded-xl hover:shadow-glow transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent/10 rounded-lg">
                  <Bot className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{bot.name}</h3>
                  <p className="text-sm text-text-secondary">{bot.strategy}</p>
                </div>
              </div>
              <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                bot.status === 'active' ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'
              }`}>
                {bot.status}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-text-secondary mb-1">Allocation</p>
                <p className="font-semibold">{bot.allocation}</p>
              </div>
              <div>
                <p className="text-xs text-text-secondary mb-1">Performance</p>
                <p className="font-semibold text-success">{bot.performance}</p>
              </div>
              <div>
                <p className="text-xs text-text-secondary mb-1">Trades</p>
                <p className="font-semibold">{bot.trades}</p>
              </div>
              <div>
                <p className="text-xs text-text-secondary mb-1">Win Rate</p>
                <p className="font-semibold">{bot.winRate}</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => toggleBotStatus(bot.id)}
                className="flex-1 btn-primary flex items-center justify-center gap-2"
              >
                {bot.status === 'active' ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>Activate</span>
                  </>
                )}
              </button>
              <button className="btn-secondary px-4">
                <Settings className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Create Bot Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="glass-card p-6 sm:p-8 rounded-2xl max-w-md w-full">
            <div className="flex items-center gap-3 mb-6">
              <Zap className="w-6 h-6 text-accent" />
              <h3 className="text-xl sm:text-2xl font-bold">Create Trading Bot</h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Bot Name</label>
                <input
                  type="text"
                  value={newBot.name}
                  onChange={(e) => setNewBot({ ...newBot, name: e.target.value })}
                  placeholder="e.g., Momentum Pro"
                  className="input-field w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Strategy</label>
                <select
                  value={newBot.strategy}
                  onChange={(e) => setNewBot({ ...newBot, strategy: e.target.value })}
                  className="input-field w-full"
                >
                  <option value="trend-following">Trend Following</option>
                  <option value="arbitrage">Cross-Exchange Arbitrage</option>
                  <option value="dca">Dollar Cost Averaging</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Initial Allocation ($)</label>
                <input
                  type="number"
                  value={newBot.allocation}
                  onChange={(e) => setNewBot({ ...newBot, allocation: e.target.value })}
                  placeholder="1000"
                  className="input-field w-full"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={createBot}
                  className="flex-1 btn-primary"
                >
                  Create Bot
                </button>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}