import React, { useState, useMemo } from 'react';
import { CalculationMode } from './types';
import CalculatorCard from './components/CalculatorCard';
import TabButton from './components/TabButton';
import { PlusCircleIcon, MinusCircleIcon, CashIcon } from './components/Icons';

const App: React.FC = () => {
  const [activeMode, setActiveMode] = useState<CalculationMode>(CalculationMode.ADD_TAX);

  const TABS = useMemo(() => [
    {
      mode: CalculationMode.ADD_TAX,
      label: 'إضافة الضريبة',
      icon: <PlusCircleIcon className="w-5 h-5" />,
    },
    {
      mode: CalculationMode.EXTRACT_TAX,
      label: 'استخراج الضريبة',
      icon: <MinusCircleIcon className="w-5 h-5" />,
    },
    {
      mode: CalculationMode.FROM_TAX,
      label: 'من مبلغ الضريبة',
      icon: <CashIcon className="w-5 h-5" />,
    },
  ], []);

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500 pb-2">
            حاسبة الضرائب الحديثة
          </h1>
          <p className="text-slate-400 text-lg">
            احسب ضريبة القيمة المضافة بسهولة ودقة
          </p>
        </header>

        <main>
          <div className="bg-slate-800/50 backdrop-blur-sm p-2 rounded-xl flex items-center justify-center gap-2 mb-6 shadow-lg border border-slate-700">
            {TABS.map((tab) => (
              <TabButton
                key={tab.mode}
                label={tab.label}
                icon={tab.icon}
                isActive={activeMode === tab.mode}
                onClick={() => setActiveMode(tab.mode)}
              />
            ))}
          </div>
          
          <CalculatorCard key={activeMode} mode={activeMode} />
        </main>
        
        <footer className="text-center mt-8 text-slate-500 text-sm">
          <p>
            تصميم وتطوير ايمن الصلوي رقم الجوال 0565347238
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;