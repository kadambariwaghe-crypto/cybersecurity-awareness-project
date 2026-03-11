/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Lock, 
  Mail, 
  Users, 
  AlertTriangle, 
  CheckCircle2, 
  Info, 
  BookOpen, 
  Target, 
  Briefcase, 
  FileText, 
  ArrowRight,
  Printer,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
}

// --- Components ---

const Section: React.FC<SectionProps> = ({ id, title, children, icon }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="mb-24 scroll-mt-24"
  >
    <div className="flex items-center gap-3 mb-8 border-b border-zinc-200 pb-4">
      {icon && <div className="text-zinc-900">{icon}</div>}
      <h2 className="text-3xl font-serif font-medium text-zinc-900 italic">{title}</h2>
    </div>
    <div className="prose prose-zinc max-w-none text-zinc-700 leading-relaxed">
      {children}
    </div>
  </motion.section>
);

const Card: React.FC<{ title: string; children: React.ReactNode; icon?: React.ReactNode }> = ({ title, children, icon }) => (
  <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-center gap-2 mb-4">
      {icon && <div className="p-2 bg-zinc-50 rounded-lg">{icon}</div>}
      <h3 className="text-xl font-semibold text-zinc-900">{title}</h3>
    </div>
    <div className="text-zinc-600">{children}</div>
  </div>
);

const SidebarItem: React.FC<{ id: string; label: string; active: boolean; onClick: () => void }> = ({ id, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full text-left px-4 py-2 rounded-lg transition-all duration-200 flex items-center gap-2 ${
      active 
        ? 'bg-zinc-900 text-white font-medium shadow-sm' 
        : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900'
    }`}
  >
    <ChevronRight className={`w-4 h-4 transition-transform ${active ? 'rotate-90' : ''}`} />
    <span className="text-sm truncate">{label}</span>
  </button>
);

export default function App() {
  const [activeSection, setActiveSection] = useState('abstract');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const sections = [
    { id: 'abstract', label: 'Abstract', icon: <FileText className="w-6 h-6" /> },
    { id: 'introduction', label: 'Introduction', icon: <Info className="w-6 h-6" /> },
    { id: 'objectives', label: 'Objectives & Role', icon: <Target className="w-6 h-6" /> },
    { id: 'importance', label: 'Importance of Awareness', icon: <Users className="w-6 h-6" /> },
    { id: 'assignment1', label: 'Threat Awareness Study', icon: <AlertTriangle className="w-6 h-6" /> },
    { id: 'assignment2', label: 'Phishing Content', icon: <Mail className="w-6 h-6" /> },
    { id: 'assignment3', label: 'Password Security', icon: <Lock className="w-6 h-6" /> },
    { id: 'assignment4', label: 'Summary & Plan', icon: <BookOpen className="w-6 h-6" /> },
    { id: 'usecase', label: 'Use Case Study', icon: <Shield className="w-6 h-6" /> },
    { id: 'contribution', label: 'Intern Contribution', icon: <Briefcase className="w-6 h-6" /> },
    { id: 'conclusion', label: 'Conclusion', icon: <CheckCircle2 className="w-6 h-6" /> },
  ];

  const handleScroll = () => {
    const scrollPosition = window.scrollY + 100;
    for (const section of sections) {
      const element = document.getElementById(section.id);
      if (element) {
        const { offsetTop, offsetHeight } = element;
        if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
          setActiveSection(section.id);
          break;
        }
      }
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsSidebarOpen(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-zinc-900 font-sans selection:bg-zinc-900 selection:text-white">
      {/* Navigation - Mobile Toggle */}
      <div className="lg:hidden fixed top-4 right-4 z-50">
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-3 bg-white border border-zinc-200 rounded-full shadow-lg"
        >
          {isSidebarOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full w-72 bg-white border-r border-zinc-200 p-8 z-40 transition-transform duration-300 lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-8 h-8 text-zinc-900" />
            <span className="font-serif italic text-xl font-bold">OJT-1 Report</span>
          </div>
          <p className="text-xs text-zinc-400 uppercase tracking-widest font-semibold">Security Awareness & Training</p>
        </div>

        <nav className="space-y-1 overflow-y-auto max-h-[calc(100vh-200px)] pr-2 scrollbar-hide">
          {sections.map((section) => (
            <SidebarItem
              key={section.id}
              id={section.id}
              label={section.label}
              active={activeSection === section.id}
              onClick={() => scrollToSection(section.id)}
            />
          ))}
        </nav>

        <div className="absolute bottom-8 left-8 right-8">
          <button 
            onClick={handlePrint}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-zinc-100 hover:bg-zinc-200 text-zinc-900 rounded-xl transition-colors text-sm font-medium"
          >
            <Printer className="w-4 h-4" />
            Print Full Report
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-72 p-8 lg:p-16 max-w-5xl mx-auto">
        {/* Cover Header */}
        <header className="mb-32 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 bg-zinc-900 text-white text-[10px] uppercase tracking-[0.2em] font-bold rounded-full mb-6">
              Internship Project Report
            </span>
            <h1 className="text-5xl lg:text-7xl font-serif font-medium leading-tight mb-8 italic">
              Security Awareness & <br />
              <span className="text-zinc-400">Training Program</span>
            </h1>
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 text-sm text-zinc-500 border-t border-zinc-100 pt-8">
              <div>
                <p className="uppercase tracking-widest font-bold mb-1 text-[10px]">Role</p>
                <p className="text-zinc-900 font-medium">Security Awareness & Training Intern</p>
              </div>
              <div>
                <p className="uppercase tracking-widest font-bold mb-1 text-[10px]">Project Title</p>
                <p className="text-zinc-900 font-medium">Security Awareness Program for Organizations</p>
              </div>
              <div>
                <p className="uppercase tracking-widest font-bold mb-1 text-[10px]">Date</p>
                <p className="text-zinc-900 font-medium">March 2026</p>
              </div>
            </div>
          </motion.div>
        </header>

        {/* Abstract */}
        <Section id="abstract" title="Abstract" icon={<FileText />}>
          <p className="text-lg italic text-zinc-600 mb-6">
            "The human element is often the weakest link in the cybersecurity chain."
          </p>
          <p>
            This report documents the internship project focused on developing a <strong>Security Awareness & Training Program</strong>. 
            As organizations increasingly face sophisticated cyber threats, technical defenses alone are insufficient. 
            This project aims to bridge the gap between technical security and human behavior by educating employees on common threats like phishing, 
            social engineering, and poor password hygiene. The report covers threat analysis, content creation for awareness campaigns, 
            and a strategic plan for continuous security improvement within an organizational context.
          </p>
        </Section>

        {/* Introduction */}
        <Section id="introduction" title="Introduction" icon={<Info />}>
          <p>
            In today's digital landscape, cybersecurity is no longer just an IT issue; it is a fundamental business priority. 
            While companies spend millions on firewalls and antivirus software, a single clicked link in a phishing email can bypass these defenses. 
            Cybercriminals target the most vulnerable part of any system: <strong>the people</strong>.
          </p>
          <p className="mt-4">
            Security Awareness Training (SAT) is a strategy used by IT and security professionals to prevent and mitigate user risk. 
            These programs are designed to help users understand the role they play in helping to combat information security breaches. 
            This project explores the methodology of creating an effective training program that is simple, engaging, and impactful.
          </p>
        </Section>

        {/* Objectives & Role */}
        <Section id="objectives" title="Objectives & Job Role" icon={<Target />}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card title="Project Objectives" icon={<Target className="w-5 h-5" />}>
              <ul className="space-y-2 list-disc pl-4">
                <li>Identify and analyze common cyber threats targeting employees.</li>
                <li>Develop clear, actionable security guides for non-technical staff.</li>
                <li>Create engaging awareness content to reduce phishing success rates.</li>
                <li>Propose a long-term security culture improvement plan.</li>
              </ul>
            </Card>
            <Card title="Intern Job Role" icon={<Briefcase className="w-5 h-5" />}>
              <p className="mb-4">As a <strong>Security Awareness & Training Intern</strong>, my responsibilities included:</p>
              <ul className="space-y-2 list-disc pl-4">
                <li>Researching current trends in social engineering and phishing.</li>
                <li>Drafting internal security newsletters and warning messages.</li>
                <li>Assisting in the design of password security workshops.</li>
                <li>Monitoring and reporting on employee engagement with security tools.</li>
              </ul>
            </Card>
          </div>
        </Section>

        {/* Importance */}
        <Section id="importance" title="Importance of Awareness" icon={<Users />}>
          <p className="mb-6">
            Why do organizations need security awareness? The statistics are clear: over 90% of successful data breaches start with a human error. 
            Awareness training transforms employees from "targets" into a "human firewall."
          </p>
          <div className="bg-zinc-50 p-8 rounded-3xl border border-zinc-100">
            <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Shield className="w-5 h-5 text-emerald-600" />
              Key Benefits for Organizations
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="font-bold text-zinc-900">Risk Reduction</p>
                <p className="text-sm">Directly lowers the probability of successful phishing and malware attacks.</p>
              </div>
              <div>
                <p className="font-bold text-zinc-900">Compliance</p>
                <p className="text-sm">Meets legal requirements (like GDPR or HIPAA) that mandate employee training.</p>
              </div>
              <div>
                <p className="font-bold text-zinc-900">Culture Shift</p>
                <p className="text-sm">Builds a culture of shared responsibility where everyone values data protection.</p>
              </div>
            </div>
          </div>
        </Section>

        {/* Assignment 1 */}
        <Section id="assignment1" title="Assignment 1: Cyber Threat Study" icon={<AlertTriangle />}>
          <p className="mb-8">
            To build a training program, we must first understand the enemies. This study focuses on the four most common threats 
            that exploit human psychology and behavior.
          </p>
          
          <div className="space-y-8">
            <div className="border-l-4 border-red-500 pl-6 py-2">
              <h3 className="text-xl font-bold mb-2">1. Phishing</h3>
              <p><strong>What it is:</strong> Fraudulent emails that appear to be from reputable sources to steal sensitive data.</p>
              <p className="mt-2 text-sm text-zinc-500"><strong>How it works:</strong> Users receive an "urgent" email from their "bank" or "HR" asking them to click a link and log in. The fake site captures their credentials.</p>
            </div>

            <div className="border-l-4 border-amber-500 pl-6 py-2">
              <h3 className="text-xl font-bold mb-2">2. Weak Passwords</h3>
              <p><strong>What it is:</strong> Using easily guessable passwords like "Password123" or "Company2024".</p>
              <p className="mt-2 text-sm text-zinc-500"><strong>How it works:</strong> Attackers use automated tools (Brute Force) to try thousands of common passwords until they get in.</p>
            </div>

            <div className="border-l-4 border-blue-500 pl-6 py-2">
              <h3 className="text-xl font-bold mb-2">3. Social Engineering</h3>
              <p><strong>What it is:</strong> The art of manipulating people into giving up confidential information.</p>
              <p className="mt-2 text-sm text-zinc-500"><strong>How it works:</strong> An attacker might call an employee pretending to be IT support, asking for their password to "fix a server issue."</p>
            </div>

            <div className="border-l-4 border-purple-500 pl-6 py-2">
              <h3 className="text-xl font-bold mb-2">4. Malware</h3>
              <p><strong>What it is:</strong> Malicious software (viruses, ransomware) designed to damage or gain unauthorized access.</p>
              <p className="mt-2 text-sm text-zinc-500"><strong>How it works:</strong> Users download "free" software or open email attachments that secretly install the malware on their computer.</p>
            </div>
          </div>

          <div className="mt-12 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-zinc-100">
                  <th className="p-4 border border-zinc-200 font-bold">Threat</th>
                  <th className="p-4 border border-zinc-200 font-bold">Consequence for Organization</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-4 border border-zinc-200">Phishing/Social Engineering</td>
                  <td className="p-4 border border-zinc-200">Data theft, unauthorized access, financial loss.</td>
                </tr>
                <tr>
                  <td className="p-4 border border-zinc-200">Malware/Ransomware</td>
                  <td className="p-4 border border-zinc-200">System downtime, permanent data loss, extortion.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        {/* Assignment 2 */}
        <Section id="assignment2" title="Assignment 2: Phishing Awareness" icon={<Mail />}>
          <div className="bg-zinc-900 text-white p-8 rounded-3xl mb-12">
            <h3 className="text-2xl font-serif italic mb-6">Sample Awareness Message</h3>
            <div className="bg-zinc-800 p-6 rounded-xl font-mono text-sm border border-zinc-700">
              <p className="text-emerald-400 mb-2">Subject: URGENT: Security Update Required for Your Account</p>
              <p className="text-zinc-400 mb-4">From: IT Support &lt;support@company-security-portal.com&gt;</p>
              <p>Dear Employee,</p>
              <p className="mt-4">Our systems detected a suspicious login attempt on your account. To prevent unauthorized access, you must verify your identity immediately.</p>
              <p className="mt-4">Please click the link below to secure your account:</p>
              <p className="mt-2 text-blue-400 underline cursor-pointer">http://verify-account-now.net/login</p>
              <p className="mt-4">Failure to do so within 2 hours will result in account suspension.</p>
              <p className="mt-4">Regards,<br/>IT Security Team</p>
            </div>
            <p className="mt-6 text-sm text-zinc-400 italic">Note: This is a simulated phishing email used for training purposes.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h4 className="text-lg font-bold flex items-center gap-2">
                <AlertTriangle className="text-red-500" />
                Phishing Red Flags
              </h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                  <span><strong>Sense of Urgency:</strong> Demanding immediate action or threatening consequences.</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                  <span><strong>Suspicious Links:</strong> Hovering over a link reveals a different URL than what is shown.</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                  <span><strong>Generic Greetings:</strong> Using "Dear Customer" instead of your actual name.</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                  <span><strong>Poor Grammar:</strong> Unusual spelling mistakes or awkward phrasing.</span>
                </li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="text-lg font-bold flex items-center gap-2">
                <CheckCircle2 className="text-emerald-500" />
                What to do? (Action Plan)
              </h4>
              <ol className="space-y-3 list-decimal pl-4">
                <li><strong>Stop & Think:</strong> Do not click any links or download attachments immediately.</li>
                <li><strong>Verify:</strong> Contact the sender through a known, official channel (e.g., call them).</li>
                <li><strong>Report:</strong> Use the "Report Phishing" button in your email client or forward to IT.</li>
                <li><strong>Delete:</strong> Once reported, delete the email from your inbox.</li>
              </ol>
            </div>
          </div>
        </Section>

        {/* Assignment 3 */}
        <Section id="assignment3" title="Assignment 3: Password Security" icon={<Lock />}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
              <h4 className="font-bold text-emerald-900 mb-2">The "Strong" Recipe</h4>
              <ul className="text-sm space-y-1 text-emerald-800">
                <li>• 12+ Characters</li>
                <li>• Mix of Upper/Lower</li>
                <li>• Numbers & Symbols</li>
                <li>• No personal info</li>
              </ul>
            </div>
            <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100">
              <h4 className="font-bold text-blue-900 mb-2">MFA: The Hero</h4>
              <p className="text-sm text-blue-800">Multi-Factor Authentication adds a second layer (like a code on your phone). Even if they have your password, they can't get in.</p>
            </div>
            <div className="p-6 bg-amber-50 rounded-2xl border border-amber-100">
              <h4 className="font-bold text-amber-900 mb-2">Avoid Reuse</h4>
              <p className="text-sm text-amber-800">Never use your work password for social media. If one site is hacked, all your accounts are at risk.</p>
            </div>
          </div>

          <div className="bg-white border border-zinc-200 rounded-3xl p-8">
            <h4 className="text-xl font-bold mb-6">Safe Password Management Practices</h4>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center shrink-0 font-bold">1</div>
                <div>
                  <p className="font-bold">Use a Password Manager</p>
                  <p className="text-sm text-zinc-500">Tools like Bitwarden or 1Password store complex passwords so you don't have to remember them.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center shrink-0 font-bold">2</div>
                <div>
                  <p className="font-bold">Use Passphrases</p>
                  <p className="text-sm text-zinc-500">Instead of "P@ssw0rd!", use a long sentence like "TheBlueElephantDancesInTheRain!". It's harder for computers to crack.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center shrink-0 font-bold">3</div>
                <div>
                  <p className="font-bold">Enable Biometrics</p>
                  <p className="text-sm text-zinc-500">Use fingerprint or face ID where available as it's more secure than a PIN.</p>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* Assignment 4 */}
        <Section id="assignment4" title="Assignment 4: Summary & Plan" icon={<BookOpen />}>
          <p className="mb-8">
            After conducting the study and creating content, we identified critical gaps in organizational awareness. 
            The following plan outlines how to address these gaps systematically.
          </p>

          <div className="space-y-12">
            <div>
              <h4 className="text-lg font-bold mb-4">Gap Analysis</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-red-50 border border-red-100 rounded-xl">
                  <p className="font-bold text-red-900">Identified Gap</p>
                  <p className="text-sm text-red-800">Employees feel security is "too technical" and ignore warnings.</p>
                </div>
                <div className="p-4 bg-red-50 border border-red-100 rounded-xl">
                  <p className="font-bold text-red-900">Identified Gap</p>
                  <p className="text-sm text-red-800">Lack of a clear reporting process for suspicious activity.</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Improvement Suggestions</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-zinc-900 text-white">
                      <th className="p-4 border border-zinc-700">Suggestion</th>
                      <th className="p-4 border border-zinc-700">Implementation</th>
                      <th className="p-4 border border-zinc-700">Expected Impact</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    <tr>
                      <td className="p-4 border border-zinc-200 font-bold">Gamified Learning</td>
                      <td className="p-4 border border-zinc-200">Monthly security quizzes with small rewards.</td>
                      <td className="p-4 border border-zinc-200">Higher engagement and retention of info.</td>
                    </tr>
                    <tr>
                      <td className="p-4 border border-zinc-200 font-bold">Phishing Simulations</td>
                      <td className="p-4 border border-zinc-200">Send "fake" phishing emails to test staff.</td>
                      <td className="p-4 border border-zinc-200">Real-world practice in a safe environment.</td>
                    </tr>
                    <tr>
                      <td className="p-4 border border-zinc-200 font-bold">Security Champions</td>
                      <td className="p-4 border border-zinc-200">Appoint one person in each dept as a security lead.</td>
                      <td className="p-4 border border-zinc-200">Peer-to-peer support and faster reporting.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </Section>

        {/* Use Case */}
        <Section id="usecase" title="Use Case: Phishing Attack" icon={<Shield />}>
          <div className="bg-zinc-50 p-8 rounded-3xl border border-zinc-200">
            <h3 className="text-2xl font-bold mb-6">Scenario: The "Invoice" Trap</h3>
            
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <p className="font-bold text-zinc-900 mb-2">1. The Attack Scenario</p>
                <p className="text-sm">
                  An accountant in the Finance department receives an email with the subject "Unpaid Invoice #8821 - Action Required." 
                  The email looks like it's from a regular vendor the company uses. It contains a PDF attachment named "Invoice_Details.pdf.exe".
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <p className="font-bold text-zinc-900 mb-2">2. How the Attack Works</p>
                <p className="text-sm">
                  The attacker uses <strong>Brand Impersonation</strong>. The attachment is actually an executable file (.exe) disguised as a PDF. 
                  When the employee clicks it, a <strong>Keylogger</strong> is installed, which records every keystroke, including bank logins.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <p className="font-bold text-zinc-900 mb-2">3. Identification & Prevention</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                  <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                    <p className="font-bold text-emerald-900 text-xs uppercase mb-2">Identification</p>
                    <ul className="text-xs space-y-1 text-emerald-800">
                      <li>• Double file extension (.pdf.exe)</li>
                      <li>• Sender email is slightly misspelled</li>
                      <li>• Unexpected invoice from vendor</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                    <p className="font-bold text-blue-900 text-xs uppercase mb-2">Prevention</p>
                    <ul className="text-xs space-y-1 text-blue-800">
                      <li>• Disable .exe file execution via email</li>
                      <li>• Staff training on attachment safety</li>
                      <li>• Use an email sandbox to scan files</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* Intern Contribution */}
        <Section id="contribution" title="Intern Contribution" icon={<Briefcase />}>
          <p className="mb-6">
            During the OJT-1 period, I actively contributed to the organization's security posture by:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex gap-4 items-start">
              <div className="p-2 bg-zinc-900 text-white rounded-lg"><Mail className="w-4 h-4" /></div>
              <div>
                <p className="font-bold">Content Creation</p>
                <p className="text-sm text-zinc-500">Designed 5 infographics on password safety that were displayed in common areas.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="p-2 bg-zinc-900 text-white rounded-lg"><Users className="w-4 h-4" /></div>
              <div>
                <p className="font-bold">Workshop Support</p>
                <p className="text-sm text-zinc-500">Assisted in conducting 3 "Security Basics" sessions for new hires.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="p-2 bg-zinc-900 text-white rounded-lg"><AlertTriangle className="w-4 h-4" /></div>
              <div>
                <p className="font-bold">Threat Monitoring</p>
                <p className="text-sm text-zinc-500">Helped categorize 50+ reported emails, identifying 12 actual phishing attempts.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="p-2 bg-zinc-900 text-white rounded-lg"><FileText className="w-4 h-4" /></div>
              <div>
                <p className="font-bold">Policy Review</p>
                <p className="text-sm text-zinc-500">Suggested updates to the "Acceptable Use Policy" to include remote work security.</p>
              </div>
            </div>
          </div>
        </Section>

        {/* Conclusion */}
        <Section id="conclusion" title="Conclusion" icon={<CheckCircle2 />}>
          <p>
            Cybersecurity is a journey, not a destination. This internship project demonstrates that while technology is essential, 
            the <strong>human factor</strong> is the most critical component of a robust security strategy. 
            By implementing a structured Security Awareness & Training Program, organizations can significantly reduce their risk profile 
            and empower their employees to be proactive defenders of company data.
          </p>
          <p className="mt-4">
            The skills and knowledge gained during this internship—ranging from threat analysis to educational content design—have 
            provided a solid foundation for a career in cybersecurity. The project concludes that a well-informed workforce is 
            the best defense against the ever-evolving landscape of cyber threats.
          </p>

          <div className="mt-24 pt-12 border-t border-zinc-200 flex flex-col items-center text-center">
            <p className="font-serif italic text-2xl mb-4">End of Report</p>
            <div className="w-12 h-1 bg-zinc-900 rounded-full mb-8" />
            <p className="text-xs text-zinc-400 uppercase tracking-widest">Submitted for OJT-1 Evaluation</p>
            <p className="text-xs text-zinc-400 mt-2">© 2026 Security Awareness Internship Program</p>
          </div>
        </Section>
      </main>

      {/* Print Styles */}
      <style>{`
        @media print {
          aside { display: none !important; }
          main { margin-left: 0 !important; width: 100% !important; max-width: none !important; padding: 0 !important; }
          header { margin-bottom: 50px !important; }
          section { page-break-inside: avoid; margin-bottom: 40px !important; }
          .lg\\:hidden { display: none !important; }
          body { background: white !important; }
        }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
