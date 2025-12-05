import { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { 
  Bot, 
  Microscope, 
  Wallet, 
  TrendingUp, 
  Zap, 
  Activity,
  ChevronRight,
  Sparkles,
  Database,
  Cpu
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import TradingBots from './components/TradingBots';
import DeSciProjects from './components/DeSciProjects';
import Portfolio from './components/Portfolio';

type View = 'dashboard' | 'trading' | 'desci' | 'portfolio';

function App() {
  const { isConnected } = useAccount();
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity },
    { id: 'trading', label: 'AI Trading', icon: Bot },
    { id: 'desci', label: 'DeSci', icon: Microscope },
    { id: 'portfolio', label: 'Portfolio', icon: Wallet },
  ];

  const renderView = () => {
    switch (currentView) {
      case 'trading':
        return <TradingBots />;
      case 'desci':
        return <DeSciProjects />;
      case 'portfolio':
        return <Portfolio />;
      default:
        return <Dashboard onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-accent/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Header */}
      <header className="relative border-b border-white/10 bg-surface/40 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="relative">
                <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-accent animate-pulse" />
                <div className="absolute inset-0 bg-accent/20 blur-xl rounded-full"></div>
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                  Abstract AI
                </h1>
                <p className="text-xs text-text-secondary hidden sm:block">Financial Suite</p>
              </div>
            </div>
            
            <div className="scale-90 sm:scale-100">
              <ConnectButton />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {!isConnected ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
            <div className="glass-card p-8 sm:p-12 rounded-2xl max-w-md w-full">
              <div className="relative mb-6">
                <Zap className="w-16 h-16 sm:w-20 sm:h-20 text-accent mx-auto animate-float" />
                <div className="absolute inset-0 bg-accent/20 blur-2xl rounded-full"></div>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">Welcome to Abstract AI</h2>
              <p className="text-text-secondary mb-8 text-sm sm:text-base">
                Connect your Abstract Global Wallet to access AI-powered trading, DeSci contributions, and passive income opportunities.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-left p-3 bg-surface/60 rounded-lg">
                  <Bot className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-sm">Automated AI Trading Bots</span>
                </div>
                <div className="flex items-center gap-3 text-left p-3 bg-surface/60 rounded-lg">
                  <Microscope className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-sm">DeSci Data Monetization</span>
                </div>
                <div className="flex items-center gap-3 text-left p-3 bg-surface/60 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-sm">Gasless Transactions</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Sidebar Navigation */}
            <aside className="lg:col-span-3">
              <nav className="glass-card p-4 rounded-xl space-y-2">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentView === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setCurrentView(item.id as View)}
                      className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${
                        isActive
                          ? 'bg-accent/20 text-accent border border-accent/30'
                          : 'hover:bg-surface/60 text-text-secondary hover:text-text'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5" />
                        <span className="font-medium">{item.label}</span>
                      </div>
                      {isActive && <ChevronRight className="w-4 h-4" />}
                    </button>
                  );
                })}
              </nav>

              {/* Quick Stats */}
              <div className="glass-card p-4 rounded-xl mt-6 hidden lg:block">
                <h3 className="text-sm font-semibold mb-4 text-text-secondary">Network Status</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">Chain</span>
                    <span className="text-sm font-medium text-accent">Abstract</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">Gas</span>
                    <span className="text-sm font-medium text-success">Gasless</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">Status</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium">Active</span>
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Content Area */}
            <main className="lg:col-span-9">
              {renderView()}
            </main>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;