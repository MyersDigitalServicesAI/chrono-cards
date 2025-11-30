import React from 'react';

interface SectionViewerProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export const SectionViewer: React.FC<SectionViewerProps> = ({ title, subtitle, children }) => {
  return (
    <div className="w-full mx-auto animate-slide-up">
      {/* Header Section */}
      <header className="mb-12 relative overflow-hidden rounded-2xl glass-panel p-8 md:p-12 border border-chrono-700/50 shadow-2xl group">
        <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-chrono-accent/5 rounded-full blur-3xl group-hover:bg-chrono-accent/10 transition-colors duration-1000"></div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-chrono-200 mb-4 tracking-tight drop-shadow-sm">
            {title}
          </h1>
          <p className="text-chrono-300 text-lg md:text-xl font-light border-l-2 border-chrono-accent/50 pl-4">
            {subtitle}
          </p>
        </div>
      </header>

      {/* Content Container */}
      <div className="prose prose-invert prose-indigo max-w-none space-y-8 pb-12">
        {React.Children.map(children, (child, index) => (
          <div 
            className="animate-fade-in" 
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {child}
          </div>
        ))}
      </div>
    </div>
  );
};

export const SectionHeader: React.FC<{ title: string }> = ({ title }) => (
  <div className="flex items-center space-x-4 mt-16 mb-8 group">
    <div className="h-px flex-1 bg-gradient-to-r from-transparent to-chrono-600 group-hover:to-chrono-accent transition-all duration-500"></div>
    <h2 className="text-2xl md:text-3xl font-bold text-white tracking-wide uppercase shadow-black drop-shadow-lg">
      <span className="text-chrono-accent mr-2 opacity-80 group-hover:opacity-100 transition-opacity">#</span>
      {title}
    </h2>
    <div className="h-px flex-1 bg-gradient-to-l from-transparent to-chrono-600 group-hover:to-chrono-accent transition-all duration-500"></div>
  </div>
);

export const SubHeader: React.FC<{ title: string }> = ({ title }) => (
  <h3 className="text-xl font-semibold text-chrono-100 mt-10 mb-4 flex items-center">
    <span className="w-2 h-2 rounded-full bg-chrono-accent mr-3 animate-pulse"></span>
    {title}
  </h3>
);

export const Paragraph: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="text-gray-300 mb-6 leading-relaxed text-lg font-light tracking-wide">
    {children}
  </p>
);

export const List: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="space-y-3 mb-8">
    {items.map((item, i) => (
      <li key={i} className="flex items-start group">
        <span className="mt-2 mr-3 w-1.5 h-1.5 bg-chrono-500 rounded-full group-hover:bg-chrono-accent group-hover:scale-150 transition-all duration-300"></span>
        <span className="text-gray-300 group-hover:text-white transition-colors duration-300" dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, '<strong class="text-chrono-100 font-bold">$1</strong>') }} />
      </li>
    ))}
  </ul>
);