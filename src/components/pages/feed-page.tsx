import React from 'react';
import { TickerChip } from '@/components/ui/ticker-chip';
import { SourcePill } from '@/components/ui/source-pill';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkline } from '@/components/ui/sparkline';
import { Filter, Clock, ExternalLink, Globe } from 'lucide-react';

// Mock data
const mockArticles = [
  {
    id: '1',
    ticker: 'NVDA',
    title: 'NVIDIA Reports Strong Q3 Earnings Beating Analyst Expectations',
    summary: 'NVIDIA Corporation reported third-quarter revenue of $60.9 billion, up 17% from the previous quarter and up 94% from a year ago. The company\'s data center revenue reached $35.1 billion, driven by strong demand for AI training and inference.',
    publishedAt: '2 hours ago',
    sources: [
      { name: 'Reuters', url: 'https://reuters.com/nvidia' },
      { name: 'Bloomberg', url: 'https://bloomberg.com/nvidia' }
    ],
    language: 'EN',
    status: 'positive' as const
  },
  {
    id: '2',
    ticker: 'NVDA',
    title: 'Analysts Raise NVIDIA Price Target Following Earnings Beat',
    summary: 'Multiple Wall Street analysts have raised their price targets for NVIDIA following the company\'s strong quarterly results. Morgan Stanley increased its target to $175, citing robust AI demand and improved supply chain efficiency.',
    publishedAt: '4 hours ago',
    sources: [
      { name: 'MarketWatch', url: 'https://marketwatch.com/nvidia' }
    ],
    language: 'EN',
    status: 'positive' as const
  },
  {
    id: '3',
    ticker: 'MSFT',
    title: 'Microsoft Cloud Revenue Growth Slows in Latest Quarter',
    summary: 'Microsoft reported Azure revenue growth of 31% in constant currency, down from 35% in the previous quarter. The company cited macroeconomic headwinds and increased competition in the cloud infrastructure market.',
    publishedAt: '6 hours ago',
    sources: [
      { name: 'CNBC', url: 'https://cnbc.com/microsoft' },
      { name: 'WSJ', url: 'https://wsj.com/microsoft' }
    ],
    language: 'EN',
    status: 'negative' as const
  }
];

const tickerGroups = mockArticles.reduce((groups, article) => {
  if (!groups[article.ticker]) {
    groups[article.ticker] = [];
  }
  groups[article.ticker].push(article);
  return groups;
}, {} as Record<string, typeof mockArticles>);

export function FeedPage() {
  const [timeFilter, setTimeFilter] = React.useState('24h');
  const [sortBy, setSortBy] = React.useState('time');

  return (
    <div className="space-y-6 md:space-y-8">
      {Object.entries(tickerGroups).map(([ticker, articles]) => (
        <div key={ticker} className="space-y-3 md:space-y-4">
          {/* Ticker Section Header - Mobile optimized */}
          <div className="flex flex-col gap-3 pb-3 border-b border-border/50">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <TickerChip 
                  ticker={ticker}
                  company={`${ticker} Corp`}
                  status={articles[0].status}
                  variant={articles[0].status}
                  size="md"
                />
                {/* Sparkline - Smaller on mobile */}
                <div className="hidden sm:flex items-center gap-2">
                  <Sparkline 
                    data={[45, 52, 48, 61, 55, 67, 63, 70]}
                    color={articles[0].status}
                    width={60}
                    height={24}
                  />
                </div>
              </div>
              
              {/* Filters - Compact on mobile */}
              <div className="flex items-center gap-2 text-xs">
                <select 
                  value={timeFilter} 
                  onChange={(e) => setTimeFilter(e.target.value)}
                  className="bg-transparent border border-border/50 rounded-lg px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="24h">24h</option>
                  <option value="48h">48h</option>
                  <option value="7d">7d</option>
                </select>
              </div>
            </div>
          </div>

          {/* Articles Grid - Single column on mobile */}
          <div className="grid gap-3 md:gap-4 md:grid-cols-2">
            {articles.map((article) => (
              <Card key={article.id} className="shadow-card hover:shadow-elevated transition-smooth bg-card/50 backdrop-blur-sm border-border/50">
                <CardHeader className="pb-2 md:pb-3">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold leading-tight text-sm md:text-base hover:text-primary cursor-pointer transition-colors line-clamp-2">
                        {article.title}
                      </h3>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground whitespace-nowrap">
                        <Clock className="w-3 h-3" />
                        {article.publishedAt}
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-1.5">
                      {article.sources.slice(0, 2).map((source, idx) => (
                        <SourcePill 
                          key={idx}
                          source={source.name} 
                          url={source.url}
                          size="sm"
                        />
                      ))}
                      {article.sources.length > 2 && (
                        <span className="text-xs text-muted-foreground">+{article.sources.length - 2}</span>
                      )}
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="pt-0 space-y-3">
                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {article.summary}
                  </p>
                  
                  <div className="flex items-center gap-1.5">
                    <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">
                      <Globe className="w-3 h-3" />
                      <span className="hidden sm:inline ml-1">Translate</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">
                      <ExternalLink className="w-3 h-3" />
                      <span className="hidden sm:inline ml-1">Source</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}