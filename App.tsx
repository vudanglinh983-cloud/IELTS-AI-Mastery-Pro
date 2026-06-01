
import React, { useState } from 'react';
import { Home } from './pages/Home';
import { Practice } from './pages/Practice';
import { Analytics } from './pages/Analytics';
import { Roadmap } from './pages/Roadmap';
import { Profile } from './pages/Profile';
import { Sidebar } from './components/Sidebar';
import { SpeakingTutor } from './pages/SpeakingTutor';
import { WritingAssessment } from './pages/WritingAssessment';
import { ModernTest } from './pages/ModernTest';
import { Vocabulary } from './pages/Vocabulary';
import { PageType } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>(PageType.HOME);

  const renderPage = () => {
    switch (currentPage) {
      case PageType.HOME:
        return <Home onNavigate={setCurrentPage} />;
      case PageType.PRACTICE:
        return <Practice onNavigate={setCurrentPage} />;
      case PageType.ANALYTICS:
        return <Analytics />;
      case PageType.ROADMAP:
        return <Roadmap />;
      case PageType.PROFILE:
        return <Profile />;
      case PageType.SPEAKING_TUTOR:
        return <SpeakingTutor onBack={() => setCurrentPage(PageType.HOME)} />;
      case PageType.WRITING_FEEDBACK:
        return <WritingAssessment onBack={() => setCurrentPage(PageType.HOME)} />;
      case PageType.LISTENING_TEST:
        return <ModernTest type="listening" onBack={() => setCurrentPage(PageType.PRACTICE)} />;
      case PageType.READING_TEST:
        return <ModernTest type="reading" onBack={() => setCurrentPage(PageType.PRACTICE)} />;
      case PageType.VOCABULARY:
        return <Vocabulary />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  const isFullscreenView = [
    PageType.SPEAKING_TUTOR,
    PageType.WRITING_FEEDBACK,
    PageType.LISTENING_TEST,
    PageType.READING_TEST
  ].includes(currentPage);

  return (
    <div className="flex bg-background-light dark:bg-background-dark min-h-screen">
      {!isFullscreenView && (
        <Sidebar current={currentPage} onNavigate={setCurrentPage} />
      )}
      <main className={`flex-1 transition-all ${isFullscreenView ? 'w-full' : 'max-w-7xl mx-auto px-8'}`}>
        {renderPage()}
      </main>
    </div>
  );
};

export default App;
