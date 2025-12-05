import { TrendingUp, Bot, Microscope, Wallet, Zap, ArrowUpRight } from 'lucide-react';

interface DashboardProps {
  onNavigate: (view: 'trading' | 'desci' | 'portfolio') => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const stats = [
    { label: 'Total Portfolio', value: '$12,458.32', change: '+12.5%', icon: Wallet, trend: 'up' },
    { label: 'Active Bots', value: '3', change: '2 profitable', icon: Bot, trend: 'up' },
    { label: 'DeSci Rewards', value: '$342.18', change: '+8.2%', icon: Microscope, trend: 'up' },
    { label: 'Monthly Yield', value: '18.4%', change: 'APY', icon: TrendingUp, trend: 'up' },
  ];

  const quickActions = [
    {
      title: 'Deploy AI Trading Bot',
      description: 'Start automated trading with AI-powered strategies',
      icon: Bot,
      color: 'accent',
      action: () => onNavigate('trading'),
    },
    {
      title: 'Contribute to DeSci',
      description: 'Share compute or data for scientific research',
      icon: Microscope,
      color: 'primary',
      action: () => onNavigate('desci'),
    },
    {
      title: 'View Portfolio',
      description: 'Track your assets and performance',
      icon: Wallet,
      color: 'accent',
      action: () => onNavigate('portfolio'),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="glass-card p-6 sm:p-8 rounded-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="relative">
          <div className="flex items-center gap-3 mb-4">
            <Zap className="w-8 h-8 text-accent" />
            <h2 className="text-2xl sm:text-3xl font-bold">Welcome Back!</h2>
          </div>
          <p className="text-text-secondary max-w-2xl text-sm sm:text-base">
            Your AI-powered financial suite is ready. Manage trading bots, contribute to DeSci projects, and track your passive income—all in one place.
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="glass-card p-4 sm:p-6 rounded-xl hover:shadow-glow transition-all">
              <div className="flex items-start justify-between mb-3">
                <div className="p-2 bg-accent/10 rounded-lg">
                  <Icon className="w-5 h-5 text-accent" />
                </div>
                <span className="text-xs text-success flex items-center gap-1">
                  <ArrowUpRight className="w-3 h-3" />
                  {stat.change}
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-xs sm:text-sm text-text-secondary">{stat.label}</div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <button
                key={index}
                onClick={action.action}
                className="glass-card p-6 rounded-xl text-left hover:shadow-glow transition-all group"
              >
                <div className="p-3 bg-accent/10 rounded-lg w-fit mb-4 group-hover:bg-accent/20 transition-colors">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <h4 className="font-semibold mb-2 group-hover:text-accent transition-colors">
                  {action.title}
                </h4>
                <p className="text-sm text-text-secondary">{action.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="glass-card p-6 rounded-xl">
        <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {[
            { action: 'Trading Bot "Momentum Pro" executed 12 trades', time: '2 hours ago', status: 'success' },
            { action: 'DeSci contribution to "Protein Folding AI" completed', time: '5 hours ago', status: 'success' },
            { action: 'Rewards claimed: $45.32', time: '1 day ago', status: 'success' },
          ].map((activity, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-surface/60 rounded-lg">
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${activity.status === 'success' ? 'bg-success' : 'bg-warning'}`}></div>
                <span className="text-sm">{activity.action}</span>
              </div>
              <span className="text-xs text-text-secondary">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}