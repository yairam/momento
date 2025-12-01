import { useState } from 'react';
import { Layout } from './components/Layout';
import { MomentInput } from './components/MomentInput';
import { MomentList } from './components/MomentList';
import { WeeklySummary } from './components/WeeklySummary';
import { useMoments } from './hooks/useMoments';

function App() {
  const [activeTab, setActiveTab] = useState<'log' | 'summary'>('log');
  const { moments, addMoment, deleteMoment, updateMoment, summary, summaries, generateSummary } = useMoments();

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'log' ? (
        <>
          <MomentInput onAddMoment={addMoment} />
          <MomentList moments={moments} onDelete={deleteMoment} onUpdate={updateMoment} />
        </>
      ) : (
        <WeeklySummary summary={summary} summaries={summaries} onGenerate={generateSummary} />
      )}
    </Layout>
  );
}

export default App;
