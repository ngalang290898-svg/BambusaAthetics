import { useState, useTransition } from 'react';
import { Page } from './types';
import PageHeader from './components/PageHeader';
import PageFooter from './components/PageFooter';
import Utama from './components/Utama';
import Mengenai from './components/Mengenai';
import RumahSukan from './components/RumahSukan';
import Acara from './components/Acara';
import Jadual from './components/Jadual';
import Anugerah from './components/Anugerah';
import Jawatankuasa from './components/Jawatankuasa';
import Risiko from './components/Risiko';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('utama');
  const [isPending, startTransition] = useTransition();

  const handlePageChange = (page: Page) => {
    startTransition(() => {
      setCurrentPage(page);
    });
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'utama':
        return <Utama onPageChange={handlePageChange} />;
      case 'mengenai':
        return <Mengenai />;
      case 'rumah_sukan':
        return <RumahSukan />;
      case 'acara':
        return <Acara />;
      case 'jadual':
        return <Jadual />;
      case 'anugerah':
        return <Anugerah />;
      case 'jawatankuasa':
        return <Jawatankuasa />;
      case 'risiko':
        return <Risiko />;
      default:
        return <Utama onPageChange={handlePageChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg text-gray-100 flex flex-col font-sans selection:bg-brand-red selection:text-white overflow-x-hidden antialiased">
      {/* 2. Page Navigation Header with Logo Hierarchy */}
      <PageHeader currentPage={currentPage} onPageChange={handlePageChange} />

      {/* Main Container with page level transitions */}
      <main className={`flex-1 relative w-full ${isPending ? 'opacity-80' : 'opacity-100'} transition-opacity duration-300`}>
        {renderContent()}
      </main>

      {/* 3. Reusable Page Footer with Brand structures */}
      <PageFooter onPageChange={handlePageChange} />
    </div>
  );
}
