import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { TickerChip } from '@/components/ui/ticker-chip';
import { SourcePill } from '@/components/ui/source-pill';
import { ConfidenceBadge } from '@/components/ui/confidence-badge';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, ChevronDown, ChevronUp, Clock, Shield, Database, Lightbulb } from 'lucide-react';

// Mock data
const mockResponse = {
  question: "Why is NVDA down today?",
  answer: "NVIDIA (NVDA) is not actually down today. In fact, the stock is up approximately 8.5% in after-hours trading following the company's strong Q3 2024 earnings report. The stock gained momentum after NVIDIA reported revenue of $60.9 billion, beating analyst estimates by 15%. The primary drivers include exceptional data center revenue growth of 94% year-over-year and strong guidance for Q4 2024.",
  evidence: [
    {
      source: "Reuters",
      url: "https://reuters.com/nvidia-earnings",
      quote: "NVIDIA reported third-quarter revenue of $60.9 billion, up 17% from the previous quarter and up 94% from a year ago",
      date: "2h ago"
    },
    {
      source: "Bloomberg",
      url: "https://bloomberg.com/nvidia-beats",
      quote: "The company's data center revenue reached $35.1 billion, driven by strong demand for AI training and inference",
      date: "3h ago"
    },
    {
      source: "MarketWatch", 
      url: "https://marketwatch.com/nvidia-analyst",
      quote: "Multiple Wall Street analysts have raised their price targets for NVIDIA following the earnings beat",
      date: "4h ago"
    }
  ],
  badges: ['No speculation', 'Cited', 'Data Fresh'],
  timestamp: "2 minutes ago"
};

const previousQuestions = [
  "What's driving Bitcoin's recent rally?",
  "Why did Microsoft Azure growth slow down?",
  "How is TSM benefiting from AI demand?",
  "What are analysts saying about the Fed's next move?",
  "Why are semiconductor stocks volatile lately?"
];

const availableTickers = ['NVDA', 'TSM', 'MSFT', 'BRBR', 'BTC', 'SPY', 'AAPL', 'GOOGL', 'AMZN'];

export function AskAIPage() {
  const [question, setQuestion] = React.useState('');
  const [limitToWatchlist, setLimitToWatchlist] = React.useState(true);
  const [selectedTickers, setSelectedTickers] = React.useState<string[]>(['NVDA', 'TSM', 'MSFT']);
  const [timeRange, setTimeRange] = React.useState('24h');
  const [showEvidence, setShowEvidence] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [hasResult, setHasResult] = React.useState(true); // For demo purposes

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
    setHasResult(true);
  };

  const handleQuestionSelect = (q: string) => {
    setQuestion(q);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold font-heading">Ask AI</h1>
        <p className="text-muted-foreground mt-1">
          Get AI-powered answers about your watchlist and market movements
        </p>
      </div>

      {/* Query Form */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Ask a Question</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Question Input */}
            <div className="flex gap-2">
              <Input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Why is NVDA down today?"
                className="flex-1"
              />
              <Button type="submit" disabled={isLoading || !question.trim()}>
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Search className="w-4 h-4" />
                )}
                {!isLoading && <span className="hidden sm:inline">Ask</span>}
              </Button>
            </div>

            {/* Options */}
            <div className="grid gap-4 md:grid-cols-3">
              {/* Watchlist Limit */}
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="watchlist"
                  checked={limitToWatchlist}
                  onCheckedChange={(checked) => setLimitToWatchlist(checked === true)}
                />
                <label
                  htmlFor="watchlist"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Limit to watchlist
                </label>
              </div>

              {/* Time Range */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Time range</label>
                <Select value={timeRange} onValueChange={setTimeRange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="24h">24 hours</SelectItem>
                    <SelectItem value="7d">7 days</SelectItem>
                    <SelectItem value="30d">30 days</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Additional Tickers */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Add tickers</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select tickers..." />
                  </SelectTrigger>
                  <SelectContent>
                    {availableTickers.map(ticker => (
                      <SelectItem key={ticker} value={ticker}>{ticker}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Selected Tickers */}
            {selectedTickers.length > 0 && (
              <div className="space-y-2">
                <label className="text-sm font-medium">Analyzing:</label>
                <div className="flex flex-wrap gap-2">
                  {selectedTickers.map(ticker => (
                    <TickerChip 
                      key={ticker} 
                      ticker={ticker}
                      size="sm"
                      showStatus={false}
                    />
                  ))}
                </div>
              </div>
            )}
          </form>
        </CardContent>
      </Card>

      {/* Result */}
      {hasResult && !isLoading && (
        <Card className="shadow-card">
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <CardTitle className="text-lg">{mockResponse.question}</CardTitle>
                <div className="flex flex-wrap gap-2">
                  {mockResponse.badges.map((badge, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs">
                      {badge === 'No speculation' && <Shield className="w-3 h-3 mr-1" />}
                      {badge === 'Cited' && <Database className="w-3 h-3 mr-1" />}
                      {badge === 'Data Fresh' && <Clock className="w-3 h-3 mr-1" />}
                      {badge}
                    </Badge>
                  ))}
                </div>
              </div>
              <span className="text-xs text-muted-foreground whitespace-nowrap">
                {mockResponse.timestamp}
              </span>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-4">
            {/* Answer */}
            <div className="prose prose-sm max-w-none">
              <p className="text-foreground leading-relaxed">{mockResponse.answer}</p>
            </div>

            {/* Evidence Toggle */}
            <div className="border-t pt-4">
              <Button
                variant="ghost"
                onClick={() => setShowEvidence(!showEvidence)}
                className="w-full justify-between"
              >
                <span className="flex items-center gap-2">
                  <Lightbulb className="w-4 h-4" />
                  Evidence ({mockResponse.evidence.length} sources)
                </span>
                {showEvidence ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </Button>

              {showEvidence && (
                <div className="mt-4 space-y-3">
                  {mockResponse.evidence.map((item, idx) => (
                    <div key={idx} className="p-3 border rounded-lg bg-muted/30">
                      <div className="flex items-center justify-between mb-2">
                        <SourcePill source={item.source} url={item.url} size="sm" />
                        <span className="text-xs text-muted-foreground">{item.date}</span>
                      </div>
                      <blockquote className="text-sm italic text-muted-foreground leading-relaxed">
                        "{item.quote}"
                      </blockquote>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Loading State */}
      {isLoading && (
        <Card>
          <CardContent className="py-12">
            <div className="text-center space-y-4">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-sm text-muted-foreground">Analyzing market data and news...</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Previous Questions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Recent Questions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {previousQuestions.map((q, idx) => (
              <div
                key={idx}
                onClick={() => handleQuestionSelect(q)}
                className="p-2 rounded-md hover:bg-muted/50 cursor-pointer transition-colors text-sm"
              >
                {q}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}