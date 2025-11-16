import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ArticleList from './components/ArticleList';
import ArticleDetail from './components/ArticleDetail';
import Homepage from './components/Homepage';
import SearchOverlay from './components/SearchOverlay';
import TagResultList from './components/TagResultList';
import { Section, Article } from './types';
import Ticker from './components/Ticker';
import AdminPanel from './components/AdminPanel';

// Helper function to generate URL-friendly slugs from strings
const slugify = (text: string) =>
  text
    .toString()
    .toLowerCase()
    .replace(/\s+/g, '-') // Replace spaces with -
    .replace(/[^\w-]+/g, '') // Remove all non-word chars
    .replace(/--+/g, '-') // Replace multiple - with single -
    .replace(/^-+/, '') // Trim - from start of text
    .replace(/-+$/, ''); // Trim - from end of text


// MOCK DATA (raw data without slugs)
const mockArticlesData: Omit<Article, 'slug'>[] = [
    // Featured
    { id: 'news-1', section: Section.News, title: 'Bitcoin Hits New All-Time High Amidst Market Frenzy', summary: 'Bitcoin surges past $75,000, driven by institutional investment and renewed retail interest.', content: 'The cryptocurrency market is experiencing a significant bull run, with Bitcoin leading the charge. Analysts attribute this surge to several factors, including the recent approval of Bitcoin ETFs by major regulatory bodies and increasing adoption by large corporations. The "digital gold" narrative is stronger than ever, with many investors viewing Bitcoin as a hedge against inflation.\\n\\nEthereum and other major altcoins have also seen substantial gains, riding the wave of positive market sentiment. However, experts caution investors to remain vigilant, as the crypto market is known for its volatility. Proper risk management is crucial for navigating these exciting but unpredictable times.', author: 'Jane Doe', date: '4 hours ago', imageUrl: 'https://images.unsplash.com/photo-1621419736349-88a6d8c39aaa?q=80&w=2071&auto=format&fit=crop', tags: ['Bitcoin', 'Market', 'All-Time High'], isFeatured: true },
    
    // Top Stories
    { id: 'guide-1', section: Section.Guides, title: 'Crypto funds bleed $1.17b in sustained U.S.-led exodus', summary: 'An introduction to the world of DeFi, explaining its core concepts and how to get started.', content: 'Decentralized Finance (DeFi) is a revolutionary movement that aims to build a new, open financial system on top of blockchain technology. Unlike traditional finance, DeFi is permissionless, transparent, and accessible to anyone with an internet connection.\\n\\nThis guide will walk you through the fundamentals of DeFi, including key concepts like lending, borrowing, decentralized exchanges (DEXs), and yield farming. We will also provide step-by-step instructions on how to set up your first DeFi wallet and interact with popular protocols. Welcome to the future of finance!', author: 'Crypto Mentor', date: 'Sep 15, 2023', imageUrl: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=1932&auto=format&fit=crop', tags: ['DeFi', 'Beginner', 'Guide', 'Finance'], isTopStory: true },
    { id: 'guide-2', section: Section.Guides, title: 'Zksync price faces test as 3.3% of released supply set to unlock next week', summary: 'Learn the differences between hot and cold wallets and best practices for keeping your digital assets safe.', content: 'In the world of cryptocurrency, you are your own bank. This freedom comes with the great responsibility of securing your own assets. This guide covers the essential topic of crypto wallets, the tools you use to store and manage your digital currencies.\\n\\nWe\'ll explore the pros and cons of different wallet types, including software wallets (hot wallets) and hardware wallets (cold wallets). You will learn best practices for seed phrase management, avoiding phishing scams, and ensuring your crypto is safe from hackers and unforeseen events. Don\'t risk your investments; learn how to secure them properly.', author: 'Security Sam', date: 'Sep 01, 2023', imageUrl: 'https://images.unsplash.com/photo-1639762681057-408e52192e50?q=80&w=2070&auto=format&fit=crop', tags: ['Security', 'Wallets', 'Hardware Wallet', 'Guide'], isTopStory: true },
    { id: 'news-4', section: Section.News, title: 'Chinese scammer Zhimin Qian faces 14 years in prison following $6B Bitcoin seizure', summary: 'Summary of the news about the scammer.', content: 'Full content of the news.', author: 'News Reporter', date: '1 day ago', imageUrl: 'https://images.unsplash.com/photo-1641829339502-7a057d155b9a?q=80&w=2071&auto=format&fit=crop', tags: ['Scam', 'Bitcoin', 'Crime'], isTopStory: true },


    // Trending / Latest
    { id: 'news-2', section: Section.News, title: 'ICP price eyes 40% upside as stablecoin supply grows', summary: 'The latest Ethereum upgrade aims to reduce transaction fees and improve scalability with "proto-danksharding".', content: 'The Ethereum network has successfully implemented the Dencun upgrade, a crucial step in its long-term scalability roadmap. The centerpiece of this upgrade is EIP-4844, also known as proto-danksharding, which introduces "blobs" to store transaction data more efficiently. This is expected to drastically lower transaction costs for Layer-2 rollups, making the Ethereum ecosystem more accessible and affordable for users.\\n\\nThe upgrade was deployed smoothly, and the community is optimistic about its impact on the network\'s performance and user experience.', author: 'John Smith', date: '25 minutes ago', imageUrl: 'https://images.unsplash.com/photo-1642104704074-af0f44353086?q=80&w=2070&auto=format&fit=crop', tags: ['Ethereum', 'Upgrade', 'Scalability', 'Dencun'], isTrending: true },
    { id: 'news-3', section: Section.News, title: 'Bitcoin miner CleanSpark eyes $1 billion raise for AI push and share buyback', summary: 'Summary of the news', content: 'Full content of the news.', author: 'Author Name', date: '29 minutes ago', imageUrl: 'https://picsum.photos/seed/miner/800/600', tags: ['Bitcoin', 'Mining', 'AI'], isTrending: true },
    { id: 'news-5', section: Section.News, title: 'U.S. Treasury issues new guidance for crypto ETF staking', summary: 'Summary of the news about ETF staking.', content: 'Full content of the news.', author: 'Finance Desk', date: '1 hour ago', imageUrl: 'https://picsum.photos/seed/treasury/800/600', tags: ['ETF', 'Staking', 'Regulation'], isTrending: true },
    { id: 'news-6', section: Section.News, title: 'Uniswap moves to cut UNI supply in new governance proposal', summary: 'Summary of the news about Uniswap.', content: 'Full content of the news.', author: 'DeFi Analyst', date: '3 hours ago', imageUrl: 'https://picsum.photos/seed/uniswap/800/600', tags: ['Uniswap', 'DeFi', 'Governance'], isTrending: true },

    // Events
    { id: 'event-6', section: Section.Events, title: 'Live Now: DeFi Security Summit', summary: 'Join live sessions with security experts to discuss the latest in smart contract auditing, exploit prevention, and risk management in the DeFi space.', content: 'This is a critical summit for anyone involved in the DeFi ecosystem. With the increasing number of exploits, staying ahead of security threats is paramount. We are bringing together white-hat hackers, auditing firms, and protocol developers to share their insights and best practices. Day 1 focuses on prevention, Day 2 on incident response.', author: 'Secure DeFi', date: 'Jul 28, 2024', startDate: new Date(new Date().setDate(new Date().getDate() - 1)).toISOString().split('T')[0], endDate: new Date(new Date().setDate(new Date().getDate() + 1)).toISOString().split('T')[0], imageUrl: 'https://images.unsplash.com/photo-1558522195-e127137878a8?q=80&w=2070&auto=format&fit=crop', tags: ['DeFi', 'Security', 'Live Event', 'Summit'] },
    { id: 'event-8', section: Section.Events, title: 'Upcoming: Web3 Gaming Expo 2024', summary: 'Explore the intersection of blockchain and gaming. Discover the next generation of play-to-earn models and decentralized game economies.', content: 'The future of gaming is here. The Web3 Gaming Expo will showcase the most innovative projects that are leveraging blockchain technology to create more immersive, player-owned experiences. Meet the teams behind the biggest upcoming titles and get a first look at the gameplay.', author: 'GameFi Guild', date: 'Jul 15, 2024', startDate: new Date(new Date().setDate(new Date().getDate() + 7)).toISOString().split('T')[0], endDate: new Date(new Date().setDate(new Date().getDate() + 9)).toISOString().split('T')[0], imageUrl: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd84627?q=80&w=2070&auto=format&fit=crop', tags: ['Gaming', 'Web3', 'NFT', 'Expo'] },
    { id: 'event-1', section: Section.Events, title: 'CryptoCon 2024 Miami', summary: 'The largest crypto conference of the year is set to take place in Miami, featuring industry leaders and innovators.', content: 'Mark your calendars for CryptoCon 2024, the premier event for the cryptocurrency and blockchain industry. This three-day conference will bring together the brightest minds, from developers and investors to regulators and entrepreneurs. Expect groundbreaking announcements, insightful panel discussions, and unparalleled networking opportunities.\\n\\nSpeakers include the founders of leading blockchain projects, CEOs of major crypto exchanges, and influential venture capitalists. Whether you\'re a seasoned crypto veteran or new to the space, CryptoCon 2024 is an event you won\'t want to miss.', author: 'Event Team', date: 'Jun 10, 2024', startDate: '2024-06-10', endDate: '2024-06-12', imageUrl: 'https://images.unsplash.com/photo-1516245834210-c4c1427873ab?q=80&w=2070&auto=format&fit=crop', tags: ['Conference', 'Miami', 'Networking', 'Innovation'] },
    { id: 'event-2', section: Section.Events, title: 'ETHDenver 2024', summary: 'Join thousands of developers and creatives at the annual ETHDenver hackathon to build decentralized applications.', content: 'ETHDenver is more than just a hackathon; it\'s a celebration of the Ethereum community and its culture of building, or "BUIDLing". This week-long event is a hub of innovation where developers from around the world collaborate to create new dApps and solutions on the Ethereum blockchain.\\n\\nThe event is free to attend and offers workshops, mentorship, and substantial prizes for the most innovative projects. It\'s an incredible opportunity to learn, network, and contribute to the future of the decentralized web.', author: 'ETHDenver Org', date: 'Feb 23, 2024', startDate: '2024-02-23', endDate: '2024-03-03', imageUrl: 'https://images.unsplash.com/photo-1639762681443-f27329c292e0?q=80&w=2070&auto=format&fit=crop', tags: ['ETHDenver', 'Hackathon', 'Ethereum', 'dApps'] },
    { id: 'event-3', section: Section.Events, title: 'Decentralized Web Summit', summary: 'A virtual summit exploring the future of a decentralized internet, with talks on Web3, DIDs, and peer-to-peer technologies.', content: 'Content for DWeb Summit...', author: 'Web3 Foundation', date: 'Aug 05, 2024', startDate: '2024-08-05', endDate: '2024-08-06', imageUrl: 'https://images.unsplash.com/photo-1639152349942-8586e33554ab?q=80&w=2070&auto=format&fit=crop', tags: ['Web3', 'Decentralization', 'Virtual Event'] },
    { id: 'event-4', section: Section.Events, title: 'NFT Visionaries Summit', summary: 'An exclusive event gathering the top artists, collectors, and builders in the NFT space to discuss the future of digital ownership.', content: 'Content for NFT summit...', author: 'NFT Now', date: 'Sep 20, 2024', startDate: '2024-09-20', endDate: '2024-09-22', imageUrl: 'https://images.unsplash.com/photo-1630599587637-293673c3066a?q=80&w=1964&auto=format&fit=crop', tags: ['NFT', 'Art', 'Community', 'Summit'] },
    { id: 'event-5', section: Section.Events, title: 'Global DeFi Conference', summary: 'A week-long virtual conference covering the latest trends in decentralized finance, from yield farming to governance.', content: 'Content for DeFi conference...', author: 'DeFi Alliance', date: 'Jul 22, 2024', startDate: '2024-07-22', endDate: '2024-07-26', imageUrl: 'https://images.unsplash.com/photo-1621935359792-6d25a8167f10?q=80&w=2070&auto=format&fit=crop', tags: ['DeFi', 'Conference', 'Virtual'] },
    
    // More articles
    { id: 'news-7', section: Section.News, title: 'Major Exchange Announces Support for New Layer-2 Solution', summary: 'One of the world\'s leading crypto exchanges has officially announced integration with a promising new Layer-2 scaling solution, aiming to reduce fees and transaction times.', content: 'Full content here.', author: 'Crypto Wire', date: '2 days ago', imageUrl: 'https://images.unsplash.com/photo-1631603090989-93f9ef69207b?q=80&w=2070&auto=format&fit=crop', tags: ['Exchange', 'Layer-2', 'Adoption'] },
    { id: 'news-8', section: Section.News, title: 'NFT Market Sees Resurgence with Innovative Art Projects', summary: 'After a brief cooldown, the NFT market is showing strong signs of recovery, led by a new wave of generative art and utility-focused projects.', content: 'Full content here.', author: 'Art Collector', date: '3 days ago', imageUrl: 'https://images.unsplash.com/photo-1634498887412-756d3c32b35a?q=80&w=1932&auto=format&fit=crop', tags: ['NFT', 'Art', 'Market'] },
    { id: 'guide-3', section: Section.Guides, title: 'What is Yield Farming? A Guide for Passive Income', summary: 'Explore the concept of yield farming in DeFi, where you can earn rewards by providing liquidity to decentralized protocols.', content: 'Full content here.', author: 'DeFi Dave', date: 'Sep 20, 2023', imageUrl: 'https://images.unsplash.com/photo-1622634267233-1465524d3893?q=80&w=2070&auto=format&fit=crop', tags: ['Yield Farming', 'DeFi', 'Passive Income', 'Guide'] },
    { id: 'guide-4', section: Section.Guides, title: 'Understanding Layer 2 Scaling Solutions', summary: 'A deep dive into the technology behind Layer 2s like Optimistic Rollups and ZK-Rollups and their role in scaling Ethereum.', content: 'Full content here.', author: 'Blockchain Expert', date: 'Jul 15, 2024', imageUrl: 'https://images.unsplash.com/photo-1640553483133-a8c635b75fa5?q=80&w=2070&auto=format&fit=crop', tags: ['Layer 2', 'Ethereum', 'Scalability', 'Guide'] },
    { id: 'guide-5', section: Section.Guides, title: 'The Tokenomics of Successful Crypto Projects', summary: 'Learn how to analyze the token economics of a project to evaluate its long-term potential and sustainability.', content: 'Full content here.', author: 'Crypto Analyst', date: 'Jul 10, 2024', imageUrl: 'https://images.unsplash.com/photo-1640955033036-8c4333c5e8de?q=80&w=2070&auto=format&fit=crop', tags: ['Tokenomics', 'Analysis', 'Investing', 'Guide'] },
];

// Add a URL-friendly slug to each article
const initialArticles: Article[] = mockArticlesData.map(article => ({
    ...article,
    slug: slugify(article.title),
}));

type View = 'home' | 'section' | 'article' | 'tag' | 'admin';

const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [view, setView] = useState<View>('home');
  const [activeSection, setActiveSection] = useState<Section | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [articles, setArticles] = useState<Article[]>(initialArticles);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);
  
  const handleNavigation = (section: Section | null) => {
    if (section) {
        setActiveSection(section);
        setView('section');
    } else {
        setActiveSection(null);
        setView('home');
    }
    setSelectedArticle(null);
    setSelectedTag(null);
    window.scrollTo(0, 0);
  };

  const handleSelectArticle = (article: Article) => {
    setSelectedArticle(article);
    setView('article');
    window.scrollTo(0, 0);
  };

  const handleSelectTag = (tag: string) => {
    setSelectedTag(tag);
    setView('tag');
    setSelectedArticle(null);
    setActiveSection(null); // Tags view is independent of sections
    window.scrollTo(0, 0);
  };
  
  const handleSelectArticleFromSearch = (article: Article) => {
    handleSelectArticle(article);
    setIsSearchOpen(false);
  };
  
    const handleCreateArticle = (articleData: Omit<Article, 'id' | 'slug'>) => {
        const newArticle: Article = {
        ...articleData,
        id: `article-${Date.now()}`,
        slug: slugify(articleData.title),
        };
        setArticles(prev => [newArticle, ...prev]);
    };
    
    const handleUpdateArticle = (updatedArticle: Article) => {
        setArticles(prev => prev.map(a => a.id === updatedArticle.id ? { ...updatedArticle, slug: slugify(updatedArticle.title) } : a));
    };

    const handleDeleteArticle = (articleId: string) => {
        setArticles(prev => prev.filter(a => a.id !== articleId));
    };


  const handleBack = () => {
    const cameFromTagPage = selectedTag !== null && !activeSection;
    const cameFromSectionPage = activeSection !== null;
    
    setSelectedArticle(null);

    if (cameFromTagPage) {
        setView('tag');
    } else if (cameFromSectionPage) {
        setView('section');
    } else {
        setView('home');
    }
    window.scrollTo(0, 0);
  };

  const articlesForSection = articles.filter(
    (article) => article.section === activeSection
  );

  const articlesForTag = articles.filter(
    (article) => selectedTag && article.tags.includes(selectedTag)
  );

  const renderContent = () => {
    switch(view) {
        case 'home':
            return <Homepage articles={articles} onSelectArticle={handleSelectArticle} onNavigate={handleNavigation} />;
        case 'section':
             if (activeSection) {
                return <ArticleList articles={articlesForSection} onSelectArticle={handleSelectArticle} />;
            }
            return null;
        case 'tag':
            if (selectedTag) {
                return <TagResultList tag={selectedTag} articles={articlesForTag} onSelectArticle={handleSelectArticle} />;
            }
            return null;
        case 'article':
            if (selectedArticle) {
                return <ArticleDetail 
                            article={selectedArticle} 
                            onBack={handleBack} 
                            allArticles={articles} 
                            onSelectArticle={handleSelectArticle}
                            onSelectTag={handleSelectTag}
                        />;
            }
            return null;
        case 'admin':
            return <AdminPanel
                        articles={articles}
                        onAdd={handleCreateArticle}
                        onUpdate={handleUpdateArticle}
                        onDelete={handleDeleteArticle}
                        onExit={() => { setView('home'); window.scrollTo(0,0); }}
                    />
        default:
            return <Homepage articles={articles} onSelectArticle={handleSelectArticle} onNavigate={handleNavigation} />;
    }
  }

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans transition-colors duration-300">
      <Header
        theme={theme}
        setTheme={setTheme}
        activeSection={activeSection}
        onNavigate={handleNavigation}
        onSearchClick={() => setIsSearchOpen(true)}
      />
      <Ticker />
      <main>
        {renderContent()}
      </main>
      <footer className="bg-surface-light dark:bg-surface-dark border-t border-gray-200 dark:border-gray-700 py-6">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-text-secondary-light dark:text-text-secondary-dark">
              <p>&copy; {new Date().getFullYear()} Crypto Insight. All rights reserved.</p>
              <p className="text-sm mt-1">Your daily source for crypto news and analysis.</p>
              <div className="mt-4">
                <button 
                  onClick={() => { setView('admin'); window.scrollTo(0, 0); }}
                  className="text-sm text-text-secondary-light dark:text-text-secondary-dark hover:text-primary-light dark:hover:text-primary-dark transition-colors"
                >
                  Manage Content
                </button>
              </div>
          </div>
      </footer>
      <SearchOverlay 
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        articles={articles}
        onSelect={handleSelectArticleFromSearch}
      />
    </div>
  );
};

export default App;