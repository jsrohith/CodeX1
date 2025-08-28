import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import JobManagement from './components/JobManagement';
import CandidateManagement from './components/CandidateManagement';
import InterviewScheduling from './components/InterviewScheduling';
import ResumeParser from './components/ResumeParser';
import { 
  mockJobDescriptions, 
  mockCandidates, 
  mockInterviews, 
  mockMetrics 
} from './data/mockData';
import { Candidate, JobDescription, Interview } from './types';
import { calculateMatchScore } from './utils/skillMatching';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [candidates, setCandidates] = useState<Candidate[]>(mockCandidates);
  const [jobs] = useState<JobDescription[]>(mockJobDescriptions);
  const [interviews] = useState<Interview[]>(mockInterviews);
  
  const handleViewJob = (job: JobDescription) => {
    console.log('Viewing job:', job);
    // In a real app, this would open a detailed job view
  };

  const handleViewCandidate = (candidate: Candidate) => {
    console.log('Viewing candidate:', candidate);
    // In a real app, this would open a detailed candidate profile
  };

  const handleCandidateExtracted = (candidateData: Partial<Candidate>) => {
    const newCandidate: Candidate = {
      id: (candidates.length + 1).toString(),
      ...candidateData,
      resumeUrl: `/resumes/${candidateData.name?.replace(/\s+/g, '-').toLowerCase()}.pdf`,
      matchScore: jobs.length > 0 ? calculateMatchScore(candidateData as Candidate, jobs[0]) : 0,
    } as Candidate;

    setCandidates(prev => [newCandidate, ...prev]);
    
    // Switch to candidates tab to show the new candidate
    setActiveTab('candidates');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard metrics={mockMetrics} />;
      case 'jobs':
        return <JobManagement jobs={jobs} onViewJob={handleViewJob} />;
      case 'candidates':
        return (
          <CandidateManagement 
            candidates={candidates} 
            jobs={jobs} 
            onViewCandidate={handleViewCandidate} 
          />
        );
      case 'interviews':
        return (
          <InterviewScheduling 
            interviews={interviews} 
            candidates={candidates}
            onScheduleInterview={(interview) => console.log('Schedule interview:', interview)}
          />
        );
      case 'parser':
        return <ResumeParser onCandidateExtracted={handleCandidateExtracted} />;
      case 'ai-insights':
        return (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">AI Insights</h1>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
              <div className="max-w-md mx-auto">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🤖</span>
                </div>
                <h2 className="text-lg font-semibold text-gray-900 mb-2">AI-Powered Analytics</h2>
                <p className="text-gray-600 mb-4">
                  Advanced hiring analytics and insights powered by machine learning algorithms would be displayed here.
                </p>
                <div className="space-y-2 text-sm text-gray-500">
                  <p>• Hiring funnel optimization recommendations</p>
                  <p>• Candidate quality predictions</p>
                  <p>• Bias detection and fairness metrics</p>
                  <p>• Time-to-hire forecasting</p>
                </div>
              </div>
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
              <div className="max-w-md mx-auto">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">⚙️</span>
                </div>
                <h2 className="text-lg font-semibold text-gray-900 mb-2">System Configuration</h2>
                <p className="text-gray-600 mb-4">
                  Platform settings, integrations, and configuration options would be available here.
                </p>
                <div className="space-y-2 text-sm text-gray-500">
                  <p>• ATS/CRM API integrations</p>
                  <p>• Email templates and notifications</p>
                  <p>• User permissions and roles</p>
                  <p>• Compliance and GDPR settings</p>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return <Dashboard metrics={mockMetrics} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="flex-1 overflow-auto">
        <div className="p-6">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

export default App;


