import React from 'react';
import { Navbar } from './navbar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FeedPage } from '@/components/pages/feed-page';
import { WhyUpDownPage } from '@/components/pages/why-up-down-page';
import { MorningBriefPage } from '@/components/pages/morning-brief-page';
import { AskAIPage } from '@/components/pages/ask-ai-page';
import { SettingsPage } from '@/components/pages/settings-page';
import { BarChart3, TrendingUp, FileText, Brain, Settings } from 'lucide-react';

export function MainLayout() {
  const [currentLanguage, setCurrentLanguage] = React.useState<'EN' | 'TH'>('EN');
  const [activeTab, setActiveTab] = React.useState('feed');

  const handleLanguageToggle = () => {
    setCurrentLanguage(currentLanguage === 'EN' ? 'TH' : 'EN');
  };

  const handleRefreshFeed = () => {
    // TODO: Implement feed refresh
    console.log('Refreshing feed...');
  };

  const handleGetMorningBrief = () => {
    setActiveTab('morning-brief');
  };

  const tabs = [
    {
      id: 'feed',
      label: 'Feed',
      icon: BarChart3,
      component: FeedPage
    },
    {
      id: 'why-up-down',
      label: 'Analysis',
      icon: TrendingUp,
      component: WhyUpDownPage
    },
    {
      id: 'morning-brief',
      label: 'Brief',
      icon: FileText,
      component: MorningBriefPage
    },
    {
      id: 'ask-ai',
      label: 'AI',
      icon: Brain,
      component: AskAIPage
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: Settings,
      component: SettingsPage
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <Navbar
        currentLanguage={currentLanguage}
        onLanguageToggle={handleLanguageToggle}
        onRefreshFeed={handleRefreshFeed}
        onGetMorningBrief={handleGetMorningBrief}
      />

      <div className="container max-w-screen-xl mx-auto px-3 md:px-4 py-4 md:py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4 md:space-y-6">
          {/* Desktop Tabs - Hidden on mobile */}
          <div className="hidden md:block">
            <TabsList className="grid w-full grid-cols-5 bg-card/50 backdrop-blur-sm border shadow-card">
              {tabs.map((tab) => (
                <TabsTrigger key={tab.id} value={tab.id} className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {/* Mobile Bottom Navigation */}
          <div className="fixed bottom-0 left-0 right-0 md:hidden bg-card/80 backdrop-blur-xl border-t border-border/50 z-40">
            <TabsList className="grid w-full grid-cols-5 rounded-none h-16 bg-transparent border-0">
              {tabs.map((tab) => (
                <TabsTrigger 
                  key={tab.id} 
                  value={tab.id} 
                  className="flex-col gap-1 h-full data-[state=active]:bg-primary/10 data-[state=active]:text-primary rounded-none border-0"
                >
                  <tab.icon className="w-5 h-5" />
                  <span className="text-xs font-medium">{tab.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {/* Tab Content */}
          {tabs.map((tab) => (
            <TabsContent key={tab.id} value={tab.id} className="mt-4 md:mt-6 focus:outline-none">
              <tab.component />
            </TabsContent>
          ))}

          {/* Mobile bottom padding */}
          <div className="md:hidden h-20" />
        </Tabs>
      </div>
    </div>
  );
}