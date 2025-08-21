import React from 'react';
import { TickerChip } from '@/components/ui/ticker-chip';
import { ConfidenceBadge } from '@/components/ui/confidence-badge';
import { WeightBar } from '@/components/ui/weight-bar';
import { SourcePill } from '@/components/ui/source-pill';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// Mock data
const mockCauses = [
  {
    ticker: 'NVDA',
    causes: [
      {
        id: '1',
        title: 'Strong Q3 Earnings Beat',
        explanation: 'NVIDIA reported revenue of $60.9B, beating estimates by 15%. Data center revenue grew 94% YoY driven by AI demand.',
        weight: 65,
        confidence: 'high' as const,
        sources: [
          { name: 'Reuters', timestamp: '2h ago' },
          { name: 'Bloomberg', timestamp: '3h ago' }
        ],
        color: 'positive' as const
      },
      {
        id: '2',
        title: 'Analyst Upgrades',
        explanation: 'Multiple analysts raised price targets. Morgan Stanley increased to $175, Wedbush to $180.',
        weight: 25,
        confidence: 'medium' as const,
        sources: [
          { name: 'MarketWatch', timestamp: '4h ago' }
        ],
        color: 'positive' as const
      },
      {
        id: '3',
        title: 'Supply Chain Improvements',
        explanation: 'Management reported better supply chain efficiency and reduced lead times for H100 chips.',
        weight: 10,
        confidence: 'medium' as const,
        sources: [
          { name: 'TechCrunch', timestamp: '5h ago' }
        ],
        color: 'positive' as const
      }
    ],
    evaluationWindow: 'Last 24h',
    overallSentiment: 'positive' as const
  },
  {
    ticker: 'MSFT',
    causes: [
      {
        id: '1',
        title: 'Azure Growth Deceleration',
        explanation: 'Azure revenue growth slowed to 31% vs 35% previous quarter, missing analyst expectations.',
        weight: 70,
        confidence: 'high' as const,
        sources: [
          { name: 'CNBC', timestamp: '6h ago' },
          { name: 'WSJ', timestamp: '7h ago' }
        ],
        color: 'negative' as const
      },
      {
        id: '2',
        title: 'Increased Competition',
        explanation: 'Management cited increased competition from AWS and Google Cloud affecting pricing power.',
        weight: 30,
        confidence: 'medium' as const,
        sources: [
          { name: 'The Information', timestamp: '8h ago' }
        ],
        color: 'negative' as const
      }
    ],
    evaluationWindow: 'Last 48h',
    overallSentiment: 'negative' as const
  }
];

export function WhyUpDownPage() {
  const [selectedTicker, setSelectedTicker] = React.useState('NVDA');
  
  const tickers = mockCauses.map(c => c.ticker);
  const selectedData = mockCauses.find(c => c.ticker === selectedTicker);

  return (
    <div className="space-y-6">
      {/* Ticker Selection */}
      <div className="flex flex-wrap gap-2">
        {tickers.map(ticker => {
          const data = mockCauses.find(c => c.ticker === ticker);
          return (
            <TickerChip
              key={ticker}
              ticker={ticker}
              status={data?.overallSentiment}
              variant={data?.overallSentiment}
              onClick={() => setSelectedTicker(ticker)}
              className={`cursor-pointer ${selectedTicker === ticker ? 'ring-2 ring-ring' : ''}`}
            />
          );
        })}
      </div>

      {selectedData && (
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl font-bold">
                Why {selectedData.ticker} is {selectedData.overallSentiment === 'positive' ? 'Up' : 'Down'}
              </h2>
              <TickerChip 
                ticker={selectedData.ticker}
                status={selectedData.overallSentiment}
                variant={selectedData.overallSentiment}
              />
            </div>
            <span className="text-sm text-muted-foreground">
              Evaluated: {selectedData.evaluationWindow}
            </span>
          </div>

          {/* Weight Bar Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Cause Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <WeightBar 
                segments={selectedData.causes.map(cause => ({
                  label: cause.title,
                  percentage: cause.weight,
                  color: cause.color
                }))}
              />
            </CardContent>
          </Card>

          {/* Cause Cards */}
          <div className="grid gap-4 md:grid-cols-2">
            {selectedData.causes.map((cause) => (
              <Card key={cause.id} className="shadow-card">
                <CardHeader>
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-2">
                      <CardTitle className="text-lg leading-tight">
                        {cause.title}
                      </CardTitle>
                      <div className="flex items-center gap-2">
                        <ConfidenceBadge level={cause.confidence} />
                        <span className="text-sm font-medium text-muted-foreground">
                          Weight: {cause.weight}%
                        </span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {cause.explanation}
                  </p>

                  {/* Weight Bar for this cause */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Impact Weight</span>
                      <span>{cause.weight}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-md overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-500 ${
                          cause.color === 'positive' ? 'bg-positive' : 'bg-negative'
                        }`}
                        style={{ width: `${cause.weight}%` }}
                      />
                    </div>
                  </div>

                  {/* Sources */}
                  <div className="space-y-2">
                    <span className="text-xs font-medium text-muted-foreground">Sources:</span>
                    <div className="flex flex-wrap gap-2">
                      {cause.sources.map((source, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <SourcePill 
                            source={source.name} 
                            size="sm"
                          />
                          <span className="text-xs text-muted-foreground">
                            {source.timestamp}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}