import React from 'react';
import type { ResumeContent } from '../../../types/resume';

interface ClassicTemplateProps {
  content: ResumeContent;
}

export const ClassicTemplate: React.FC<ClassicTemplateProps> = ({ content }) => {
  return (
    <div className="max-w-4xl mx-auto bg-white shadow-lg border border-gray-200">
      {/* Header */}
      <div className="border-b-4 border-gray-800 p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">
          {content.header.name}
        </h1>
        <div className="flex justify-center items-center gap-6 text-gray-600 text-sm">
          {content.header.email && (
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              {content.header.email}
            </span>
          )}
          {content.header.phone && (
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              {content.header.phone}
            </span>
          )}
          {content.header.location && (
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              {content.header.location}
            </span>
          )}
        </div>
      </div>

      <div className="p-8">
        {/* Summary */}
        {content.summary && (
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-3 uppercase tracking-wide border-b border-gray-300 pb-1">
              Professional Summary
            </h2>
            <p className="text-gray-700 leading-relaxed">{content.summary}</p>
          </section>
        )}

        {/* Skills */}
        {content.skills.length > 0 && (
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-3 uppercase tracking-wide border-b border-gray-300 pb-1">
              Skills
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {content.skills.map((skill, index) => (
                <span
                  key={index}
                  className="text-gray-700 text-sm border border-gray-300 px-3 py-1 rounded"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {content.experience.length > 0 && (
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4 uppercase tracking-wide border-b border-gray-300 pb-1">
              Professional Experience
            </h2>
            <div className="space-y-6">
              {content.experience.map((exp, index) => (
                <div key={index} className="border-l-2 border-gray-400 pl-4">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-lg font-bold text-gray-900">{exp.role}</h3>
                    <span className="text-sm text-gray-600 font-medium">
                      {exp.start} - {exp.end || 'Present'}
                    </span>
                  </div>
                  <h4 className="text-base font-semibold text-gray-700 mb-3 italic">
                    {exp.company}
                  </h4>
                  <ul className="space-y-1">
                    {exp.bullets.map((bullet, bulletIndex) => (
                      <li key={bulletIndex} className="text-gray-700 text-sm leading-relaxed">
                        • {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {content.education.length > 0 && (
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4 uppercase tracking-wide border-b border-gray-300 pb-1">
              Education
            </h2>
            <div className="space-y-4">
              {content.education.map((edu, index) => (
                <div key={index} className="border-l-2 border-gray-400 pl-4">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-lg font-bold text-gray-900">{edu.degree}</h3>
                    <span className="text-sm text-gray-600 font-medium">
                      {edu.start} - {edu.end || 'Present'}
                    </span>
                  </div>
                  <h4 className="text-base font-semibold text-gray-700 mb-2 italic">
                    {edu.school}
                  </h4>
                  {edu.details && edu.details.length > 0 && (
                    <ul className="space-y-1">
                      {edu.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="text-gray-700 text-sm">
                          • {detail}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Additional Information */}
        {content.extras && content.extras.length > 0 && (
          <section className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-3 uppercase tracking-wide border-b border-gray-300 pb-1">
              Additional Information
            </h2>
            <ul className="space-y-1">
              {content.extras.map((extra, index) => (
                <li key={index} className="text-gray-700 text-sm leading-relaxed">
                  • {extra}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* ATS Keywords */}
        {content.ats_keywords.length > 0 && (
          <section className="mt-8 pt-6 border-t border-gray-300">
            <h3 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide">
              ATS Keywords
            </h3>
            <div className="flex flex-wrap gap-1">
              {content.ats_keywords.map((keyword, index) => (
                <span
                  key={index}
                  className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs border border-gray-300"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
