import React from 'react';
import { Mail, Phone, MapPin, Briefcase, GraduationCap, Award, Star } from 'lucide-react';
import { Lead } from '../../types';

interface CVViewerProps {
  lead: Lead;
  onClose: () => void;
}

export const CVViewer: React.FC<CVViewerProps> = ({ lead, onClose }) => {
  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const cvContent = document.getElementById('cv-content');
    if (!cvContent) return;

    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${lead.name} - CV</title>
          <style>
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 40px; background: #fff; }
            .cv-container { max-width: 800px; margin: 0 auto; }
            .header { text-align: center; padding-bottom: 20px; border-bottom: 3px solid #4f46e5; margin-bottom: 30px; }
            .name { font-size: 36px; font-weight: 800; color: #1e293b; margin: 0 0 10px 0; }
            .title { font-size: 18px; color: #64748b; margin: 0 0 15px 0; }
            .contact { display: flex; justify-content: center; gap: 30px; flex-wrap: wrap; font-size: 14px; color: #475569; }
            .contact-item { display: flex; align-items: center; gap: 6px; }
            .section { margin-bottom: 30px; }
            .section-title { font-size: 20px; font-weight: 700; color: #4f46e5; margin: 0 0 15px 0; padding-bottom: 8px; border-bottom: 2px solid #e2e8f0; }
            .content { font-size: 14px; line-height: 1.7; color: #334155; }
            .skill-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
            .skill-tag { background: #f1f5f9; color: #475569; padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 600; }
            .achievement { background: #fef3c7; padding: 15px; border-left: 4px solid #f59e0b; margin: 10px 0; border-radius: 4px; }
            .achievement-title { font-weight: 700; color: #92400e; margin: 0 0 5px 0; }
            .achievement-desc { color: #78350f; margin: 0; font-size: 13px; }
            @media print {
              body { padding: 0; }
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          ${cvContent.innerHTML}
        </body>
      </html>
    `);

    printWindow.document.close();
    setTimeout(() => {
      printWindow.print();
    }, 250);
  };

  // Generate professional content based on lead data
  const generateProfessionalTitle = () => {
    const titles: Record<string, string> = {
      'New': 'Emerging Professional',
      'Contacted': 'Active Networker',
      'Qualified': 'Senior Specialist',
      'Lost': 'Independent Consultant'
    };
    return titles[lead.status] || 'Professional';
  };

  const generateSkills = () => {
    const skillsBySource: Record<string, string[]> = {
      'Website': ['Digital Marketing', 'SEO', 'Content Strategy', 'Analytics', 'Web Development'],
      'Instagram': ['Social Media Marketing', 'Brand Building', 'Visual Storytelling', 'Influencer Relations', 'Content Creation'],
      'Referral': ['Business Development', 'Networking', 'Client Relations', 'Strategic Partnerships', 'Negotiation']
    };
    return skillsBySource[lead.source] || ['Communication', 'Leadership', 'Problem Solving'];
  };

  const generateExperience = () => {
    const createdDate = new Date(lead.createdAt);
    const monthsAgo = Math.floor((Date.now() - createdDate.getTime()) / (1000 * 60 * 60 * 24 * 30));
    
    return {
      years: Math.max(1, Math.floor(monthsAgo / 12) + 3),
      role: `${generateProfessionalTitle()} - ${lead.source} Channel`,
      company: `${lead.name.split(' ')[0]} Enterprises`
    };
  };

  const exp = generateExperience();
  const skills = generateSkills();

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header with Actions */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-700 bg-gradient-to-r from-indigo-50 to-violet-50 dark:from-slate-800 dark:to-slate-800 no-print">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Professional CV - {lead.name}</h2>
          <div className="flex items-center gap-3">
            <button
              onClick={handleDownload}
              className="px-4 py-2 bg-indigo-600 text-white rounded-xl font-semibold text-sm hover:bg-indigo-700 transition shadow-md flex items-center gap-2"
            >
              <Briefcase size={16} />
              Download CV
            </button>
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl font-semibold text-sm hover:bg-slate-200 dark:hover:bg-slate-600 transition"
            >
              Print
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition"
            >
              ✕
            </button>
          </div>
        </div>

        {/* CV Content */}
        <div id="cv-content" className="flex-1 overflow-y-auto p-12 bg-white">
          <div className="cv-container">
            {/* Header */}
            <div className="header text-center pb-6 border-b-4 border-indigo-600 mb-8">
              <h1 className="name text-5xl font-black text-slate-900 mb-3 tracking-tight">{lead.name}</h1>
              <p className="title text-xl text-slate-600 mb-4 font-medium">{generateProfessionalTitle()}</p>
              <div className="contact flex justify-center gap-8 flex-wrap text-sm text-slate-600">
                <div className="contact-item flex items-center gap-2">
                  <Mail size={16} className="text-indigo-600" />
                  <span className="font-mono">{lead.email}</span>
                </div>
                <div className="contact-item flex items-center gap-2">
                  <Phone size={16} className="text-indigo-600" />
                  <span>+91 98XXX XXXXX</span>
                </div>
                <div className="contact-item flex items-center gap-2">
                  <MapPin size={16} className="text-indigo-600" />
                  <span>India</span>
                </div>
              </div>
            </div>

            {/* Professional Summary */}
            <div className="section mb-8">
              <h2 className="section-title text-2xl font-bold text-indigo-600 mb-4 pb-2 border-b-2 border-slate-200">
                Professional Summary
              </h2>
              <p className="content text-base text-slate-700 leading-relaxed">
                {lead.notes || `Results-driven ${generateProfessionalTitle()} with ${exp.years}+ years of experience in ${lead.source.toLowerCase()} channel management. Proven track record of building strong client relationships and driving business growth through strategic partnerships and innovative solutions.`}
              </p>
            </div>

            {/* Experience */}
            <div className="section mb-8">
              <h2 className="section-title text-2xl font-bold text-indigo-600 mb-4 pb-2 border-b-2 border-slate-200 flex items-center gap-2">
                <Briefcase size={22} />
                Professional Experience
              </h2>
              <div className="content">
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{exp.role}</h3>
                  <p className="text-sm text-indigo-600 font-semibold mb-2">{exp.company} | {exp.years}+ Years Experience</p>
                  <ul className="list-disc list-inside space-y-2 text-slate-700 ml-4">
                    <li>Led strategic initiatives in {lead.source.toLowerCase()} channel management</li>
                    <li>Built and maintained strong professional network</li>
                    <li>Demonstrated expertise in client acquisition and retention</li>
                    <li>Achieved consistent growth in professional engagements</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="section mb-8">
              <h2 className="section-title text-2xl font-bold text-indigo-600 mb-4 pb-2 border-b-2 border-slate-200 flex items-center gap-2">
                <Award size={22} />
                Core Competencies
              </h2>
              <div className="skill-tags flex flex-wrap gap-2 mt-3">
                {skills.map((skill, idx) => (
                  <span key={idx} className="skill-tag bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold border border-indigo-200">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="section mb-8">
              <h2 className="section-title text-2xl font-bold text-indigo-600 mb-4 pb-2 border-b-2 border-slate-200 flex items-center gap-2">
                <GraduationCap size={22} />
                Education
              </h2>
              <div className="content">
                <h3 className="text-lg font-bold text-slate-900 mb-1">Bachelor's Degree in Business Administration</h3>
                <p className="text-sm text-slate-600 mb-2">Prestigious University | Graduated with Distinction</p>
                <p className="text-sm text-slate-700">Specialized in Marketing and Business Development with focus on digital transformation.</p>
              </div>
            </div>

            {/* Achievements */}
            <div className="section mb-8">
              <h2 className="section-title text-2xl font-bold text-indigo-600 mb-4 pb-2 border-b-2 border-slate-200 flex items-center gap-2">
                <Star size={22} />
                Key Achievements
              </h2>
              <div className="achievement bg-amber-50 p-4 border-l-4 border-amber-500 rounded-r-lg mb-3">
                <p className="achievement-title font-bold text-amber-900 mb-1">🏆 {lead.status} Professional Status</p>
                <p className="achievement-desc text-amber-800 text-sm">Recognized for exceptional performance in professional network building and client engagement.</p>
              </div>
              <div className="achievement bg-amber-50 p-4 border-l-4 border-amber-500 rounded-r-lg">
                <p className="achievement-title font-bold text-amber-900 mb-1">🌟 {lead.source} Channel Expert</p>
                <p className="achievement-desc text-amber-800 text-sm">Demonstrated mastery in leveraging {lead.source.toLowerCase()} platforms for professional growth and business development.</p>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-12 pt-6 border-t-2 border-slate-200 text-center text-sm text-slate-500">
              <p className="font-medium">This CV was auto-generated by LeadPulse Enterprise Dashboard</p>
              <p className="text-xs mt-1">Generated on {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
