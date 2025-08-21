import React from 'react';
import { TickerChip } from '@/components/ui/ticker-chip';
import { Button } from '@/components/ui/button';
import { RefreshCw, FileText } from 'lucide-react';

const watchlistTickers = [
  { ticker: 'BRBR', company: 'BRBBank', status: 'positive' as const },
  { ticker: 'NVDA', company: 'NVIDIA Corp', status: 'positive' as const },
  { ticker: 'TSM', company: 'Taiwan Semiconductor', status: 'neutral' as const },
  { ticker: 'MSFT', company: 'Microsoft Corp', status: 'negative' as const },
  { ticker: 'BTC', company: 'Bitcoin', status: 'positive' as const },
  { ticker: 'SPY', company: 'SPDR S&P 500 ETF', status: 'neutral' as const }
];

interface NavbarProps {
  currentLanguage: 'EN' | 'TH';
  onLanguageToggle: () => void;
  onRefreshFeed: () => void;
  onGetMorningBrief: () => void;
}

export function Navbar({ 
  currentLanguage, 
  onLanguageToggle, 
  onRefreshFeed, 
  onGetMorningBrief 
}: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="container max-w-screen-xl mx-auto px-3 md:px-4">
        <div className="flex h-14 md:h-16 items-center justify-between gap-3">
          {/* App Title - Minimal on mobile */}
          <div className="flex items-center gap-4 min-w-0">
            <h1 className="text-lg md:text-xl font-bold font-heading text-primary truncate">
              Market Brief
            </h1>
          </div>

          {/* Actions - Minimal on mobile */}
          <div className="flex items-center gap-1.5 md:gap-2">
            {/* Action Buttons - Icons only on mobile */}
            <Button
              variant="ghost"
              size="sm"
              onClick={onRefreshFeed}
              className="h-8 w-8 md:w-auto md:px-3"
            >
              <RefreshCw className="w-4 h-4" />
              <span className="hidden md:inline ml-2">Refresh</span>
            </Button>

            <Button
              size="sm"
              onClick={onGetMorningBrief}
              className="h-8 w-8 md:w-auto md:px-3 bg-gradient-primary hover:opacity-90"
            >
              <FileText className="w-4 h-4" />
              <span className="hidden md:inline ml-2">Brief</span>
            </Button>
          </div>
        </div>

        {/* Mobile Watchlist - Cleaner horizontal scroll */}
        <div className="pb-3 pt-1 overflow-hidden">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
            {watchlistTickers.map((item) => (
              <TickerChip
                key={item.ticker}
                ticker={item.ticker}
                company={item.company}
                status={item.status}
                variant={item.status}
                size="sm"
                className="flex-shrink-0"
              />
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}