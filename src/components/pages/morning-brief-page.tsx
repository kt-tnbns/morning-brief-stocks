import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { SourcePill } from '@/components/ui/source-pill';
import { TickerChip } from '@/components/ui/ticker-chip';
import { Globe, Copy, Download, Calendar } from 'lucide-react';

// Mock data
const mockBrief = {
  date: '2024-01-22',
  time: '07:45 Asia/Bangkok',
  overview: [
    'Asian markets opened mixed with technology stocks leading gains amid positive earnings momentum',
    'US futures point to higher open following strong corporate earnings and cooling inflation data',
    'Bitcoin and crypto markets stabilize after recent volatility, institutional adoption continues'
  ],
  tickerAnalysis: [
    {
      ticker: 'NVDA',
      points: [
        'Q3 earnings beat expectations with $60.9B revenue (+94% YoY), driven by AI demand (Reuters, Jan 21)',
        'Multiple analyst upgrades with price targets raised to $175-180 range (MarketWatch, Jan 21)'
      ]
    },
    {
      ticker: 'TSM',
      points: [
        'December revenue up 22.8% YoY to $7.87B, beating estimates on strong AI chip demand (Bloomberg, Jan 21)',
        'Management reaffirms capex guidance of $28-32B for 2024 expansion (WSJ, Jan 20)'
      ]
    },
    {
      ticker: 'MSFT',
      points: [
        'Azure growth decelerated to 31% in Q2, missing 33% consensus estimate (CNBC, Jan 21)',
        'Management cites macro headwinds and increased cloud competition (The Information, Jan 21)'
      ]
    },
    {
      ticker: 'BTC',
      points: [
        'Bitcoin ETF inflows reach $4.6B in January, indicating strong institutional demand (CoinDesk, Jan 21)',
        'MicroStrategy announces additional $155M Bitcoin purchase, total holdings now 190K BTC (Reuters, Jan 20)'
      ]
    }
  ],
  language: 'EN' as const
};

const previousBriefs = [
  { date: '2024-01-21', title: 'Market Consolidation Continues' },
  { date: '2024-01-20', title: 'Tech Earnings Drive Sentiment' },
  { date: '2024-01-19', title: 'Fed Policy Expectations Shift' },
  { date: '2024-01-18', title: 'Crypto Rally Gains Momentum' }
];

export function MorningBriefPage() {
  const [currentLanguage, setCurrentLanguage] = React.useState<'EN' | 'TH'>('EN');

  const handleCopyBrief = () => {
    const briefText = `
Market Brief - ${mockBrief.date} ${mockBrief.time}

Market Overview:
${mockBrief.overview.map(point => `• ${point}`).join('\n')}

Individual Analysis:
${mockBrief.tickerAnalysis.map(ticker => 
  `${ticker.ticker}:\n${ticker.points.map(point => `• ${point}`).join('\n')}`
).join('\n\n')}
    `.trim();
    
    navigator.clipboard.writeText(briefText);
  };

  const handleExportMarkdown = () => {
    const markdown = `
# Market Brief - ${mockBrief.date}

*Generated at ${mockBrief.time}*

## Market Overview

${mockBrief.overview.map(point => `- ${point}`).join('\n')}

## Individual Analysis

${mockBrief.tickerAnalysis.map(ticker => 
  `### ${ticker.ticker}\n\n${ticker.points.map(point => `- ${point}`).join('\n')}`
).join('\n\n')}
    `.trim();
    
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `market-brief-${mockBrief.date}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-heading">Morning Brief</h1>
          <p className="text-muted-foreground mt-1">
            {mockBrief.date} • {mockBrief.time}
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentLanguage(currentLanguage === 'EN' ? 'TH' : 'EN')}
          >
            <Globe className="w-4 h-4" />
            Translate to {currentLanguage === 'EN' ? 'TH' : 'EN'}
          </Button>
          <Button variant="outline" size="sm" onClick={handleCopyBrief}>
            <Copy className="w-4 h-4" />
            Copy Brief
          </Button>
          <Button variant="outline" size="sm" onClick={handleExportMarkdown}>
            <Download className="w-4 h-4" />
            Export MD
          </Button>
        </div>
      </div>

      {/* Market Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Market Overview</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {mockBrief.overview.map((point, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
              <p className="text-sm leading-relaxed">{point}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Ticker Analysis */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Individual Analysis</h2>
        
        <div className="grid gap-4 md:grid-cols-2">
          {mockBrief.tickerAnalysis.map((ticker) => (
            <Card key={ticker.ticker} className="shadow-card">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <TickerChip 
                    ticker={ticker.ticker}
                    showStatus={false}
                    variant="neutral"
                  />
                  <CardTitle className="text-lg">{ticker.ticker} Analysis</CardTitle>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {ticker.points.map((point, idx) => {
                  // Extract source info from the point
                  const sourceMatch = point.match(/\((.*?)\)/);
                  const sourceInfo = sourceMatch ? sourceMatch[1] : '';
                  const cleanPoint = point.replace(/\s*\([^)]*\)\s*$/, '');
                  
                  return (
                    <div key={idx} className="space-y-2">
                      <div className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full mt-2 flex-shrink-0" />
                        <p className="text-sm leading-relaxed">{cleanPoint}</p>
                      </div>
                      {sourceInfo && (
                        <div className="ml-6">
                          <SourcePill 
                            source={sourceInfo.split(',')[0]} 
                            size="sm"
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Previous Briefs */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Previous Briefs
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {previousBriefs.map((brief, idx) => (
              <div key={idx} className="flex items-center justify-between p-2 rounded-md hover:bg-muted/50 cursor-pointer transition-colors">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-mono text-muted-foreground">{brief.date}</span>
                  <span className="text-sm">{brief.title}</span>
                </div>
                <Button variant="ghost" size="sm">View</Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}