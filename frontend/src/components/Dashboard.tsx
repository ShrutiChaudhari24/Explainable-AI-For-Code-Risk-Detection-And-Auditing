import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Home,
  Upload,
  BarChart3,
  FileText,
  Lightbulb,
  Brain,
  Zap,
  TrendingUp,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import Navigation from './Navigation';
import CodeInput from './CodeInput';
import RiskResults from './RiskResults';
import Explainability from './Explainability';
import AnalyticsDashboard from './AnalyticsDashboard';
import AuditReport from './AuditReport';
import AnalysisHistory from './AnalysisHistory';
import MyProfile from './MyProfile';
import ContactSupport from './ContactSupport';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState('dashboard');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const [datasetRisk, setDatasetRisk] = useState<any>(null);
  const [selectedRiskId, setSelectedRiskId] = useState<string | undefined>(undefined);
  const [language, setLanguage] = useState('python');


  const handleCodeSubmit = async (submittedCode: string) => {
    setIsAnalyzing(true);
    try {
      const apiBase = 'http://127.0.0.1:8000';

      // Get or refresh token
      let token = localStorage.getItem('userToken');

      // If no token, try to get one from backend
      if (!token && user?.email && user?.uid) {
        try {
          const loginRes = await fetch(`${apiBase}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              email: user.email,
              firebase_uid: user.uid,
            }),
          });
          
          if (!loginRes.ok) {
            const error = await loginRes.json();
            throw new Error(error.detail || 'Backend authentication failed');
          }
          
          const data = await loginRes.json();
          token = data.access_token;
          localStorage.setItem('userToken', token);
          console.log('User authenticated with backend');
        } catch (e: any) {
          console.error('Backend login error:', e.message);
          throw new Error(`Authentication failed: ${e.message}`);
        }
      }

      if (!token) {
        throw new Error('Not authenticated - please log in to your account');
      }

      // Prepare FormData for code analysis
      const formData = new FormData();
      formData.append('code', submittedCode);
      formData.append('language', language);

      // Send analysis request with authentication
      const response = await fetch(`${apiBase}/api/analyze`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        let errorMessage = `API error: ${response.status}`;
        
        try {
          const errorData = JSON.parse(errorText);
          errorMessage = errorData.detail || errorMessage;
        } catch {
          errorMessage = errorText || errorMessage;
        }
        
        console.error('Analysis error:', errorMessage);
        throw new Error(errorMessage);
      }

      const result = await response.json();
      console.log('Analysis completed successfully:', result);
      setDatasetRisk(result.dataset_risk || null);

      // Store analysis in localStorage for caching
      if (result.history_id) {
        localStorage.setItem(`lastAnalysisId`, result.history_id);
      }

      const risks = (result.findings || []).map((finding: any, idx: number) => {
        let exploitScenario = finding.exploit_scenario || '';
        let recommendedFix = finding.fix_suggestion || '';

        if (result.dataset_risk && result.dataset_risk.rationale && !exploitScenario) {
          exploitScenario = result.dataset_risk.rationale;
        }

        return {
          id: finding.id || idx.toString(),
          lineNumber: finding.line || finding.lineNumber || 0,
          riskType: finding.risk_type || finding.issue || finding.riskType || '',
          severity: finding.severity || 'Medium',
          cwe: finding.cwe || '',
          description: finding.description || finding.explanation || '',
          source: finding.source || finding.standard || '',
          category: finding.category || finding.standard || 'General',
          explanation: finding.explanation || 'This issue was detected by our AI analysis system.',
          exploitScenario:
            exploitScenario ||
            'A potential exploit could involve leveraging this vulnerability to compromise system security.',
          recommendedFix:
            recommendedFix || 'Review the highlighted code and implement proper security controls.',
          confidence: finding.model_confidence || finding.confidence || 75,
          codeSnippet: finding.codeSnippet || '',
          timestamp: new Date(),
        };
      });

      setAnalysisResults({
        risks,
        analysisDate: new Date(),
        codeContent: submittedCode,
      });

      // Trigger refresh of analysis history after successful analysis
      console.log('Analysis saved to backend. Analysis History should refresh.');

      setActiveSection('analyze');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      alert('Failed to analyze code: ' + errorMessage);
      console.error('Full error:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const stats = [
    {
      label: 'Total Analyses',
      value: '14',
      icon: BarChart3,
      color: 'from-blue-500 to-blue-600',
    },
    {
      label: 'Vulnerabilities Found',
      value: '38',
      icon: Zap,
      color: 'from-red-500 to-red-600',
    },
    {
      label: 'Issues Resolved',
      value: '22',
      icon: TrendingUp,
      color: 'from-green-500 to-green-600',
    },
    {
      label: 'Code Quality Score',
      value: '78%',
      icon: Brain,
      color: 'from-purple-500 to-purple-600',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Navigation */}
      <Navigation onNavigation={setActiveSection} activeSection={activeSection} />

      {/* Main Content */}
      <main className="pt-16 lg:ml-64 min-h-[calc(100vh-64px)]">
        <div className="p-4 sm:p-6 lg:p-8">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Dashboard Home */}
            {activeSection === 'dashboard' && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                    Welcome, {user?.displayName || user?.email?.split('@')[0] || 'User'}! 👋
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">
                    Here's an overview of your code analysis activity
                  </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                              {stat.label}
                            </p>
                            <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                              {stat.value}
                            </p>
                          </div>
                          <div
                            className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-lg flex items-center justify-center`}
                          >
                            <Icon size={28} className="text-white" />
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-8 text-white shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
                    onClick={() => setActiveSection('analyze')}
                  >
                    <Upload size={32} className="mb-3" />
                    <h3 className="text-xl font-bold mb-2">Analyze Code</h3>
                    <p className="text-blue-100">
                      Submit code for security analysis and get instant results
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-8 text-white shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
                    onClick={() => setActiveSection('history')}
                  >
                    <BarChart3 size={32} className="mb-3" />
                    <h3 className="text-xl font-bold mb-2">View History</h3>
                    <p className="text-purple-100">
                      Check your previous analyses and results
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-8 text-white shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
                    onClick={() => setActiveSection('profile')}
                  >
                    <Home size={32} className="mb-3" />
                    <h3 className="text-xl font-bold mb-2">My Profile</h3>
                    <p className="text-green-100">
                      Update your account information and preferences
                    </p>
                  </motion.div>
                </div>

                {/* Info Banner */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6"
                >
                  <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                    💡 Did you know?
                  </h3>
                  <p className="text-blue-800 dark:text-blue-200 text-sm">
                    Our AI uses explainable methods to identify vulnerabilities with 95%+ accuracy. You can understand exactly why each issue was flagged!
                  </p>
                </motion.div>
              </div>
            )}

            {/* Analyze Code Section */}
            {activeSection === 'analyze' && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    Analyze Code
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">
                    Submit code for comprehensive security analysis
                  </p>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                    Programming Language
                  </label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  >
                    <option value="python">Python</option>
                    <option value="javascript">JavaScript</option>
                    <option value="java">Java</option>
                    <option value="cpp">C++</option>
                    <option value="c">C</option>
                    <option value="csharp">C#</option>
                    <option value="go">Go</option>
                    <option value="rust">Rust</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <CodeInput onCodeSubmit={handleCodeSubmit} isLoading={isAnalyzing} />
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg h-fit">
                    <h3 className="font-bold text-gray-900 dark:text-white mb-4">
                      Analysis Features
                    </h3>
                    <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-red-500 rounded-full" />
                        Security Vulnerabilities
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-yellow-500 rounded-full" />
                        Code Quality Issues
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-blue-500 rounded-full" />
                        Performance Problems
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-green-500 rounded-full" />
                        Best Practice Violations
                      </li>
                    </ul>
                  </div>
                </div>

                {analysisResults && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4">
                      <p className="text-green-800 dark:text-green-200 text-sm">
                        ✓ Analysis complete! Scroll down to see results.
                      </p>
                    </div>

                    <RiskResults risks={analysisResults.risks} onRiskClick={(id: string) => { setSelectedRiskId(id); setActiveSection('explain'); }} />
                  </motion.div>
                )}
              </div>
            )}

            {/* Explainability */}
            {activeSection === 'explain' && (
              <Explainability
                risks={analysisResults?.risks || []}
                selectedRiskId={selectedRiskId}
                onRiskSelect={(id: string) => setSelectedRiskId(id)}
              />
            )}

            {/* Analysis History */}
            {activeSection === 'history' && <AnalysisHistory />}

            {/* My Profile */}
            {activeSection === 'profile' && <MyProfile />}

            {/* Contact/Support */}
            {activeSection === 'contact' && <ContactSupport />}
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
