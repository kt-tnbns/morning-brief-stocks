import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TickerChip } from '@/components/ui/ticker-chip';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Trash2, Plus, Settings, Database, Clock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const defaultWatchlist = ['BRBR', 'NVDA', 'TSM', 'MSFT', 'BTC', 'SPY'];
const availableTickers = [
  'AAPL', 'GOOGL', 'AMZN', 'META', 'NFLX', 'TSLA', 'AMD', 'INTC', 
  'CRM', 'ORCL', 'ADBE', 'ETH', 'SOL', 'QQQ', 'VTI'
];

const dataSources = [
  { name: 'Stooq', description: 'Stock prices and market data', status: 'Active' },
  { name: 'CoinGecko', description: 'Cryptocurrency prices and market data', status: 'Active' },
  { name: 'Yahoo Finance', description: 'General market data and news', status: 'Active' },
  { name: 'Reuters', description: 'Financial news and analysis', status: 'Active' },
  { name: 'Bloomberg', description: 'Professional market news', status: 'Active' }
];

export function SettingsPage() {
  const [watchlist, setWatchlist] = React.useState(defaultWatchlist);
  const [defaultLanguage, setDefaultLanguage] = React.useState<'EN' | 'TH'>('EN');
  const [dataWindow, setDataWindow] = React.useState('48h');
  const [selectedTicker, setSelectedTicker] = React.useState<string>('');
  const { toast } = useToast();

  const addTicker = () => {
    if (selectedTicker && !watchlist.includes(selectedTicker) && watchlist.length < 15) {
      setWatchlist([...watchlist, selectedTicker]);
      setSelectedTicker('');
      toast({
        title: "Ticker added",
        description: `${selectedTicker} has been added to your watchlist.`,
      });
    }
  };

  const removeTicker = (ticker: string) => {
    setWatchlist(watchlist.filter(t => t !== ticker));
    toast({
      title: "Ticker removed", 
      description: `${ticker} has been removed from your watchlist.`,
    });
  };

  const runMorningBrief = () => {
    toast({
      title: "Morning Brief Generated",
      description: "Your morning brief has been generated successfully.",
    });
  };

  const saveSettings = () => {
    toast({
      title: "Settings Saved",
      description: "Your preferences have been updated successfully.",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold font-heading">Settings</h1>
        <p className="text-muted-foreground mt-1">
          Manage your preferences and data sources
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Watchlist Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Watchlist Management
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Current Watchlist */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Current Watchlist ({watchlist.length}/15)</label>
                <Badge variant="secondary">{watchlist.length} tickers</Badge>
              </div>
              <div className="flex flex-wrap gap-2">
                {watchlist.map(ticker => (
                  <div key={ticker} className="relative group">
                    <TickerChip 
                      ticker={ticker}
                      size="sm"
                      showStatus={false}
                    />
                    <Button
                      size="icon"
                      variant="destructive"
                      className="absolute -top-2 -right-2 w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => removeTicker(ticker)}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Add New Ticker */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Add New Ticker</label>
              <div className="flex gap-2">
                <Select value={selectedTicker} onValueChange={setSelectedTicker}>
                  <SelectTrigger className="flex-1">
                    <SelectValue placeholder="Select a ticker..." />
                  </SelectTrigger>
                  <SelectContent>
                    {availableTickers
                      .filter(ticker => !watchlist.includes(ticker))
                      .map(ticker => (
                        <SelectItem key={ticker} value={ticker}>{ticker}</SelectItem>
                      ))
                    }
                  </SelectContent>
                </Select>
                <Button 
                  onClick={addTicker}
                  disabled={!selectedTicker || watchlist.length >= 15}
                >
                  <Plus className="w-4 h-4" />
                  Add
                </Button>
              </div>
              {watchlist.length >= 15 && (
                <p className="text-xs text-muted-foreground">
                  Maximum of 15 tickers allowed in watchlist
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Preferences */}
        <Card>
          <CardHeader>
            <CardTitle>Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Default Language */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Default Language</label>
              <Select value={defaultLanguage} onValueChange={(value: 'EN' | 'TH') => setDefaultLanguage(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="EN">English (EN)</SelectItem>
                  <SelectItem value="TH">Thai (TH)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Data Window Default */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Default Data Window</label>
              <Select value={dataWindow} onValueChange={setDataWindow}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="24h">24 hours</SelectItem>
                  <SelectItem value="48h">48 hours</SelectItem>
                  <SelectItem value="7d">7 days</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Actions */}
            <div className="space-y-2 pt-4">
              <Button onClick={runMorningBrief} variant="outline" className="w-full">
                <Clock className="w-4 h-4" />
                Run Morning Brief Now
              </Button>
              <Button onClick={saveSettings} className="w-full">
                Save Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Data Sources */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5" />
              Data Sources
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Information about data sources used for market data and news aggregation.
              </p>
              
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {dataSources.map((source, idx) => (
                  <div key={idx} className="p-3 border rounded-lg bg-muted/30">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{source.name}</h4>
                      <Badge 
                        variant={source.status === 'Active' ? 'default' : 'secondary'}
                        className="text-xs"
                      >
                        {source.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {source.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-3 bg-muted/50 rounded-lg">
                <p className="text-xs text-muted-foreground">
                  <strong>Disclaimer:</strong> Data is provided for informational purposes only and should not be considered as financial advice. 
                  Market data may be delayed and accuracy is not guaranteed. Please consult with a financial advisor before making investment decisions.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}