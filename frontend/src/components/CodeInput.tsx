import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileText, X, AlertCircle } from 'lucide-react';

interface CodeInputProps {
  onCodeSubmit: (code: string) => void;
  isLoading?: boolean;
}

const CodeInput: React.FC<CodeInputProps> = ({ onCodeSubmit, isLoading = false }) => {
  const [code, setCode] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (file.type.startsWith('text/') || file.name.endsWith('.js') || file.name.endsWith('.ts') || 
        file.name.endsWith('.py') || file.name.endsWith('.java') || file.name.endsWith('.cpp') ||
        file.name.endsWith('.c') || file.name.endsWith('.cs') || file.name.endsWith('.php')) {
      setUploadedFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setCode(e.target?.result as string || '');
      };
      reader.readAsText(file);
    } else {
      alert('Please upload a valid code file (.js, .ts, .py, .java, .cpp, .c, .cs, .php)');
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const removeFile = () => {
    setUploadedFile(null);
    setCode('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = () => {
    if (code.trim()) {
      onCodeSubmit(code);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Code Input
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Upload your code file or paste code directly for risk analysis
        </p>
      </div>

      {/* File Upload Area */}
      <div
        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 ${
          dragActive
            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
            : 'border-gray-300 dark:border-gray-600 hover:border-primary-400'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".js,.ts,.py,.java,.cpp,.c,.cs,.php,.txt"
          onChange={handleFileInput}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        
        <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-lg font-medium text-gray-900 dark:text-white mb-2">
          Drop your code file here
        </p>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          or click to browse files
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Supports: JavaScript, TypeScript, Python, Java, C++, C#, PHP
        </p>
      </div>

      {/* Uploaded File Info */}
      {uploadedFile && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg flex items-center justify-between"
        >
          <div className="flex items-center space-x-3">
            <FileText className="w-5 h-5 text-primary-600" />
            <div>
              <p className="font-medium text-gray-900 dark:text-white">
                {uploadedFile.name}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {(uploadedFile.size / 1024).toFixed(1)} KB
              </p>
            </div>
          </div>
          <button
            onClick={removeFile}
            className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
          >
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </motion.div>
      )}

      {/* Code Editor */}
      <div className="mt-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Code Editor
        </label>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Paste your code here or upload a file..."
          className="w-full h-64 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          style={{ fontFamily: 'Monaco, Consolas, "Courier New", monospace' }}
        />
      </div>

      {/* Action Buttons */}
      <div className="mt-6 flex justify-between items-center">
        <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
          <AlertCircle className="w-4 h-4" />
          <span>Analysis will detect security vulnerabilities and code quality issues</span>
        </div>
        
        <button
          onClick={handleSubmit}
          disabled={!code.trim() || isLoading}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Analyzing...</span>
            </>
          ) : (
            <>
              <span>Analyze Code</span>
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
};

export default CodeInput;
