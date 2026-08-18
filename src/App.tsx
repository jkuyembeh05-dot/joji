import { useState, useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import { Editor } from './components/Editor';
import { ModernTemplate } from './templates/ModernTemplate';
import { ProfessionalTemplate } from './templates/ProfessionalTemplate';
import { MinimalTemplate } from './templates/MinimalTemplate';
import { AdvancedTemplate } from './templates/AdvancedTemplate';
import { TimelineTemplate } from './templates/TimelineTemplate';
import { SkillsDashboardTemplate } from './templates/SkillsDashboardTemplate';
import { PortfolioTemplate } from './templates/PortfolioTemplate';
import { GradientCreativeTemplate } from './templates/GradientCreativeTemplate';
import { ErrorBoundary } from './components/ErrorBoundary';
import { CVData, TemplateId } from './types';
import { AlertTriangle, Download, Layout, ZoomIn, ZoomOut, RotateCcw, Eye, FileText, Menu, X as CloseIcon } from 'lucide-react';

const initialData: CVData = {
  personalInfo: {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    summary: '',
  },
  experiences: [],
  educations: [],
  skills: [],
};

function App() {
  const [data, setData] = useState<CVData>(initialData);
  const [template, setTemplate] = useState<TemplateId>('advanced');
  const [zoom, setZoom] = useState(0.8);
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [printError, setPrintError] = useState<string | null>(null);
  const componentRef = useRef<HTMLDivElement>(null);

  const print = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: `${data.personalInfo.fullName || 'CV'}_Resume`,
    onBeforeGetContent: () => setPrintError(null),
    onPrintError: (location, error) => {
      console.error(`Failed to generate the PDF (${location}):`, error);
      setPrintError('Could not generate the PDF. Please try again or use your browser\u2019s print dialog.');
    },
  });

  const handlePrint = () => {
    if (!componentRef.current) {
      setPrintError('The CV preview is not ready yet. Please wait a moment and try again.');
      return;
    }
    print();
  };

  const renderTemplate = () => {
    switch (template) {
      case 'modern':
        return <ModernTemplate data={data} />;
      case 'professional':
        return <ProfessionalTemplate data={data} />;
      case 'minimal':
        return <MinimalTemplate data={data} />;
      case 'advanced':
        return <AdvancedTemplate data={data} />;
      case 'timeline':
        return <TimelineTemplate data={data} />;
      case 'dashboard':
        return <SkillsDashboardTemplate data={data} />;
      case 'portfolio':
        return <PortfolioTemplate data={data} />;
      case 'gradient':
        return <GradientCreativeTemplate data={data} />;
      default:
        return <ModernTemplate data={data} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
      {printError && (
        <div
          role="alert"
          className="sticky top-0 z-[60] flex items-start gap-2 bg-red-50 border-b border-red-200 px-4 py-3 text-xs font-bold text-red-700"
        >
          <AlertTriangle size={16} className="flex-shrink-0 mt-0.5" />
          <span className="flex-1">{printError}</span>
          <button onClick={() => setPrintError(null)} aria-label="Dismiss error" className="text-red-500">
            <CloseIcon size={16} />
          </button>
        </div>
      )}
      {/* Mobile Header */}
      <header className="lg:hidden bg-white border-b border-slate-200 px-4 py-3 sticky top-0 z-50 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-1.5 rounded-lg">
            <Layout className="text-white" size={20} />
          </div>
          <span className="font-bold text-slate-900">CV Pro</span>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={handlePrint}
            className="p-2 bg-slate-900 text-white rounded-lg active:scale-95 transition-transform"
          >
            <Download size={18} />
          </button>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 bg-slate-100 text-slate-600 rounded-lg"
          >
            {isMenuOpen ? <CloseIcon size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Template Selector Overlay */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)}>
          <div className="absolute top-16 left-4 right-4 bg-white rounded-2xl p-4 shadow-2xl animate-in slide-in-from-top duration-200" onClick={e => e.stopPropagation()}>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 px-1">Select Template</h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'modern', label: 'Modern' },
                { id: 'professional', label: 'Professional' },
                { id: 'minimal', label: 'Minimal' },
                { id: 'advanced', label: 'Advanced' },
                { id: 'timeline', label: 'Timeline' },
                { id: 'dashboard', label: 'Dashboard' },
                { id: 'portfolio', label: 'Portfolio' },
                { id: 'gradient', label: 'Creative' }
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => { setTemplate(t.id as TemplateId); setIsMenuOpen(false); }}
                  className={`px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                    template === t.id
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                      : 'bg-slate-50 text-slate-600'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Desktop Header */}
      <header className="hidden lg:flex bg-white border-b border-slate-200 px-6 py-3 justify-between items-center sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-2 rounded-xl shadow-lg shadow-blue-200">
            <Layout className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 leading-tight">CV Builder</h1>
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Professional Editor</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
            {[
              { id: 'modern', label: 'Modern' },
              { id: 'professional', label: 'Professional' },
              { id: 'minimal', label: 'Minimal' },
              { id: 'advanced', label: 'Advanced' },
              { id: 'timeline', label: 'Timeline' },
              { id: 'dashboard', label: 'Dashboard' },
              { id: 'portfolio', label: 'Portfolio' },
              { id: 'gradient', label: 'Creative' }
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTemplate(t.id as TemplateId)}
                className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all duration-200 ${
                  template === t.id
                    ? 'bg-white text-blue-600 shadow-sm ring-1 ring-slate-200'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="h-8 w-[1px] bg-slate-200"></div>

          <button
            onClick={handlePrint}
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-xl font-bold transition-all active:scale-95 shadow-lg shadow-slate-200"
          >
            <Download size={18} />
            Download PDF
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        {/* Editor Sidebar */}
        <div className={`flex-1 lg:flex-none lg:w-[450px] overflow-y-auto bg-white border-r border-slate-200 shadow-xl z-10 transition-all duration-300 ${activeTab === 'edit' ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 hidden lg:block'}`}>
          <div className="py-6 px-4 lg:py-8 lg:px-6">
            <ErrorBoundary title="The editor could not be displayed">
              <Editor data={data} onChange={setData} />
            </ErrorBoundary>
          </div>
        </div>
        
        {/* Preview Area */}
        <div className={`flex-1 bg-slate-200 overflow-y-auto p-4 lg:p-12 flex flex-col items-center relative transition-all duration-300 ${activeTab === 'preview' ? 'translate-x-0' : 'translate-x-full lg:translate-x-0 hidden lg:block'}`}>
          {/* Zoom Controls */}
          <div className="fixed bottom-20 lg:bottom-8 right-4 lg:right-8 flex flex-col gap-2 z-50">
            <button 
              onClick={() => setZoom(prev => Math.min(prev + 0.1, 1.2))}
              className="p-3 bg-white rounded-full shadow-lg hover:bg-slate-50 text-slate-600 transition-all active:scale-90"
              title="Zoom In"
            >
              <ZoomIn size={20} />
            </button>
            <button 
              onClick={() => setZoom(prev => Math.max(prev - 0.1, 0.4))}
              className="p-3 bg-white rounded-full shadow-lg hover:bg-slate-50 text-slate-600 transition-all active:scale-90"
              title="Zoom Out"
            >
              <ZoomOut size={20} />
            </button>
            <button 
              onClick={() => setZoom(0.8)}
              className="p-3 bg-white rounded-full shadow-lg hover:bg-slate-50 text-slate-600 transition-all active:scale-90"
              title="Reset Zoom"
            >
              <RotateCcw size={20} />
            </button>
          </div>

          {/* CV Paper */}
          <div 
            className="transition-transform duration-300 ease-out origin-top w-full flex justify-center"
            style={{ transform: `scale(${window.innerWidth < 1024 ? Math.min(zoom, (window.innerWidth - 32) / 794) : zoom})` }}
          >
            <div className="w-[210mm] min-h-[297mm] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.15)] rounded-sm overflow-hidden mb-12 flex-shrink-0">
              <div ref={componentRef} className="h-full">
                <ErrorBoundary title="This template could not be rendered">
                  {renderTemplate()}
                </ErrorBoundary>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Tab Bar */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 flex justify-around items-center z-50">
          <button 
            onClick={() => setActiveTab('edit')}
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'edit' ? 'text-blue-600' : 'text-slate-400'}`}
          >
            <FileText size={20} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Editor</span>
          </button>
          <button 
            onClick={() => setActiveTab('preview')}
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'preview' ? 'text-blue-600' : 'text-slate-400'}`}
          >
            <Eye size={20} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Preview</span>
          </button>
        </div>
      </main>
    </div>
  );
}

export default App;
