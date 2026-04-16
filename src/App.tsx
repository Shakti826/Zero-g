/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Monitor, 
  Apple, 
  Zap, 
  ShieldCheck, 
  Copy, 
  Check, 
  ArrowRight, 
  ArrowLeft,
  Download,
  Coffee,
  Database,
  Trash2,
  Wind,
  Shield,
  Globe,
  Battery,
  Activity,
  Search,
  Layout,
  RefreshCw,
  Printer,
  Type,
  Wifi,
  Package,
  Clock,
  Moon
} from 'lucide-react';
import { Platform, Issue, Solution } from './types';
import { CLEANUP_DATA } from './constants';

export default function App() {
  const [step, setStep] = useState(1);
  const [platform, setPlatform] = useState<Platform | null>(null);
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [hasBackup, setHasBackup] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showModal, setShowModal] = useState<'privacy' | 'terms' | 'contact' | null>(null);

  // Reset state when going back to platform selection
  useEffect(() => {
    if (step === 1) {
      setSelectedIssue(null);
      setHasBackup(false);
    }
  }, [step]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const Modal = ({ title, children, onClose }: { title: string, children: React.ReactNode, onClose: () => void }) => (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto shadow-2xl border border-zen-border"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-medium">{title}</h3>
          <button onClick={onClose} className="p-2 hover:bg-zen-gray rounded-full transition-colors">
            <ArrowLeft className="rotate-90" size={20} />
          </button>
        </div>
        <div className="prose prose-sm text-zen-muted leading-relaxed space-y-4">
          {children}
        </div>
      </motion.div>
    </motion.div>
  );

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-12 md:py-24 max-w-4xl mx-auto">
      {/* Header */}
      <header className="text-center mb-16">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center gap-2 mb-4"
        >
          <div className="w-10 h-10 bg-zen-accent rounded-full flex items-center justify-center text-white">
            <Wind size={24} />
          </div>
          <h1 className="text-4xl font-light tracking-tight text-zen-text">Zero-G</h1>
        </motion.div>
        <p className="text-zen-muted font-light max-w-md mx-auto">
          Minimalist digital decluttering. No software, just pure efficiency.
        </p>
      </header>

      {/* Stepper Progress */}
      <div className="w-full max-w-xs flex justify-between mb-12 relative">
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-zen-border -translate-y-1/2 z-0" />
        {[1, 2, 3].map((s) => (
          <div 
            key={s}
            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium z-10 transition-all duration-500 ${
              step >= s ? 'bg-zen-accent text-white' : 'bg-zen-gray text-zen-muted border border-zen-border'
            }`}
          >
            {s}
          </div>
        ))}
      </div>

      {/* Main Content */}
      <main className="w-full relative min-h-[400px]">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-medium">Choose your platform</h2>
                <p className="text-zen-muted">Select the device you want to declutter.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={() => { setPlatform('Windows'); nextStep(); }}
                  className="group p-8 bg-zen-gray border border-zen-border rounded-2xl hover:border-zen-accent transition-all text-left flex flex-col gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-white border border-zen-border flex items-center justify-center group-hover:text-zen-accent transition-colors">
                    <Monitor size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium">Windows</h3>
                    <p className="text-sm text-zen-muted">PowerShell optimized scripts.</p>
                  </div>
                </button>
                <button
                  onClick={() => { setPlatform('Mac'); nextStep(); }}
                  className="group p-8 bg-zen-gray border border-zen-border rounded-2xl hover:border-zen-accent transition-all text-left flex flex-col gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-white border border-zen-border flex items-center justify-center group-hover:text-zen-accent transition-colors">
                    <Apple size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium">macOS</h3>
                    <p className="text-sm text-zen-muted">Terminal & Zsh commands.</p>
                  </div>
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="flex items-center gap-4 mb-4">
                <button onClick={prevStep} className="p-2 hover:bg-zen-gray rounded-full transition-colors">
                  <ArrowLeft size={20} />
                </button>
                <div className="space-y-1">
                  <h2 className="text-2xl font-medium">What's the pain point?</h2>
                  <p className="text-zen-muted">Select the issue you're experiencing on {platform}.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {CLEANUP_DATA.issues.map((issue) => (
                  <button
                    key={issue.id}
                    onClick={() => { setSelectedIssue(issue); nextStep(); }}
                    className="group p-5 bg-white border border-zen-border rounded-xl hover:border-zen-accent hover:bg-zen-gray transition-all text-left flex items-center justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-zen-gray flex items-center justify-center text-zen-muted group-hover:text-zen-accent transition-colors">
                        {issue.id === 'slow-boot' && <Zap size={20} />}
                        {issue.id === 'disk-space' && <Trash2 size={20} />}
                        {issue.id === 'bloatware' && <Wind size={20} />}
                        {issue.id === 'privacy' && <Shield size={20} />}
                        {issue.id === 'network' && <Globe size={20} />}
                        {issue.id === 'battery-health' && <Battery size={20} />}
                        {issue.id === 'hardware-health' && <Activity size={20} />}
                        {issue.id === 'hidden-files' && <Search size={20} />}
                        {issue.id === 'browser-bloat' && <Wind size={20} />}
                        {issue.id === 'update-errors' && <RefreshCw size={20} />}
                        {issue.id === 'print-spooler' && <Printer size={20} />}
                        {issue.id === 'font-cache' && <Type size={20} />}
                        {issue.id === 'dns-leak' && <Wifi size={20} />}
                        {issue.id === 'app-leftovers' && <Package size={20} />}
                        {issue.id === 'spotlight-indexing' && <Search size={20} />}
                        {issue.id === 'hibernation-file' && <Moon size={20} />}
                        {issue.id === 'time-sync' && <Clock size={20} />}
                        {issue.id === 'dock-glitch' && <Layout size={20} />}
                      </div>
                      <span className="font-medium">{issue.label}</span>
                    </div>
                    <ArrowRight size={18} className="text-zen-border group-hover:text-zen-accent" />
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && platform && selectedIssue && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="flex items-center gap-4 mb-4">
                <button onClick={prevStep} className="p-2 hover:bg-zen-gray rounded-full transition-colors">
                  <ArrowLeft size={20} />
                </button>
                <div className="space-y-1">
                  <h2 className="text-2xl font-medium">{selectedIssue.label}</h2>
                  <p className="text-zen-muted">Follow these steps to declutter your {platform}.</p>
                </div>
              </div>

              {/* Safety Toggle */}
              <div className={`p-6 rounded-2xl border transition-all duration-500 ${hasBackup ? 'bg-zen-gray border-zen-border' : 'bg-blue-50/50 border-blue-100'}`}>
                <label className="flex items-start gap-4 cursor-pointer">
                  <div className="relative flex items-center">
                    <input 
                      type="checkbox" 
                      className="peer sr-only"
                      checked={hasBackup}
                      onChange={(e) => setHasBackup(e.target.checked)}
                    />
                    <div className="w-6 h-6 border-2 border-zen-accent rounded-md peer-checked:bg-zen-accent transition-all flex items-center justify-center">
                      {hasBackup && <Check size={16} className="text-white" />}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <span className="font-medium block">I have backed up my data</span>
                    <p className="text-sm text-zen-muted">Safety first. Always ensure your important files are stored elsewhere before running system commands.</p>
                  </div>
                </label>
              </div>

              {/* Solution Content */}
              <AnimatePresence>
                {hasBackup && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
                  >
                    {/* Visual Checklist */}
                    <div className="space-y-4">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-zen-muted">Step-by-Step Checklist</h3>
                      <ul className="space-y-3">
                        {selectedIssue.solutions[platform].checklist.map((item, i) => (
                          <li key={i} className="flex items-start gap-3 text-zen-text">
                            <div className="mt-1 w-5 h-5 rounded-full bg-zen-gray border border-zen-border flex items-center justify-center text-[10px] flex-shrink-0">
                              {i + 1}
                            </div>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Command Section */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-zen-muted">
                          {platform === 'Windows' ? 'PowerShell' : 'Terminal'} Command
                        </h3>
                        <button 
                          onClick={() => handleCopy(selectedIssue.solutions[platform].command)}
                          className="flex items-center gap-2 text-xs font-medium text-zen-accent hover:underline"
                        >
                          {copied ? <Check size={14} /> : <Copy size={14} />}
                          {copied ? 'Copied' : 'Copy Command'}
                        </button>
                      </div>
                      <div className="p-5 bg-zinc-900 rounded-xl font-mono text-sm text-zinc-300 overflow-x-auto border border-zinc-800 shadow-xl">
                        <code className="whitespace-nowrap">
                          {selectedIssue.solutions[platform].command}
                        </code>
                      </div>
                      <p className="text-xs text-zen-muted italic">
                        * Paste this into your {platform === 'Windows' ? 'PowerShell (Admin)' : 'Terminal'} and press Enter.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="mt-24 text-center space-y-4">
        <div className="flex items-center justify-center gap-6 text-zen-muted">
          <button onClick={() => setShowModal('privacy')} className="text-xs hover:text-zen-accent transition-colors">Privacy Policy</button>
          <button onClick={() => setShowModal('terms')} className="text-xs hover:text-zen-accent transition-colors">Terms of Service</button>
          <button onClick={() => setShowModal('contact')} className="text-xs hover:text-zen-accent transition-colors">Contact</button>
        </div>
        <p className="text-[10px] text-zen-muted uppercase tracking-widest">
          &copy; 2024 Zero-G Digital. All rights reserved.
        </p>
      </footer>

      <AnimatePresence>
        {showModal === 'privacy' && (
          <Modal title="Privacy Policy" onClose={() => setShowModal(null)}>
            <p>At Zero-G, we prioritize your privacy. Our tool is designed to be "Zero-Data" by nature.</p>
            <h4 className="text-zen-text font-medium">1. No Data Collection</h4>
            <p>We do not collect, store, or transmit any data from your device. All commands are provided for you to run locally in your own Terminal or PowerShell environment.</p>
            <h4 className="text-zen-text font-medium">2. Local Execution</h4>
            <p>Since Zero-G does not require software installation, no background processes or trackers are ever added to your system.</p>
            <h4 className="text-zen-text font-medium">3. Third-Party Links</h4>
            <p>Our website may contain links to external sites. We are not responsible for the privacy practices of these external platforms.</p>
          </Modal>
        )}

        {showModal === 'terms' && (
          <Modal title="Terms of Service" onClose={() => setShowModal(null)}>
            <p>By using Zero-G, you agree to the following terms and conditions.</p>
            <h4 className="text-zen-text font-medium">1. User Responsibility</h4>
            <p>You acknowledge that you are responsible for backing up your data before executing any system commands. Zero-G is not liable for any data loss or system instability resulting from the use of provided scripts.</p>
            <h4 className="text-zen-text font-medium">2. "As-Is" Basis</h4>
            <p>The information and commands provided are for educational purposes and are provided "as-is" without warranty of any kind.</p>
            <h4 className="text-zen-text font-medium">3. Personal Use</h4>
            <p>Zero-G is intended for personal, non-commercial use. Redistribution of our logic or premium scripts without permission is prohibited.</p>
          </Modal>
        )}

        {showModal === 'contact' && (
          <Modal title="Contact Us" onClose={() => setShowModal(null)}>
            <div className="text-center py-8 space-y-6">
              <div className="w-16 h-16 bg-zen-gray rounded-full flex items-center justify-center mx-auto text-zen-accent">
                <Coffee size={32} />
              </div>
              <div className="space-y-2">
                <p className="text-lg font-medium text-zen-text">Have questions or feedback?</p>
                <p>We'd love to hear from you. Reach out to us directly at:</p>
                <a 
                  href="mailto:project8260@gmail.com" 
                  className="text-2xl font-semibold text-zen-accent hover:underline block pt-2"
                >
                  project8260@gmail.com
                </a>
              </div>
              <p className="text-xs text-zen-muted">We typically respond within 24-48 hours.</p>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
}
