import React from 'react';
import type { ResumeContent } from '../../../types/resume';

interface MinimalTemplateProps {
  content: ResumeContent;
}

export const MinimalTemplate: React.FC<MinimalTemplateProps> = ({ content }) => {
  return (
    <div className="max-w-3xl mx-auto bg-white shadow-sm border border-gray-100">
      {/* Header */}
      <div className="bg-gray-50 p-6 border-b border-gray-200">
        <h1 className="text-2xl font-light text-gray-900 mb-3">
          {content.header.name}
        </h1>
        <div className="flex flex-wrap gap-4 text-gray-600 text-sm">
          {content.header.email && (
            <span>{content.header.email}</span>
          )}
          {content.header.phone && (
            <span>{content.header.phone}</span>
          )}
          {content.header.location && (
            <span>{content.header.location}</span>
          )}
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* Summary */}
        {content.summary && (
          <section>
            <h2 className="text-lg font-medium text-gray-900 mb-3">
              Summary
            </h2>
            <p className="text-gray-700 leading-relaxed text-sm">{content.summary}</p>
          </section>
        )}

        {/* Skills */}
        {content.skills.length > 0 && (
          <section>
            <h2 className="text-lg font-medium text-gray-900 mb-3">
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {content.skills.map((skill, index) => (
                <span
                  key={index}
                  className="text-gray-600 text-sm"
                >
                  {skill}
                  {index < content.skills.length - 1 && <span className="mx-1">•</span>}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {content.experience.length > 0 && (
          <section>
            <h2 className="text-lg font-medium text-gray-900 mb-4">
              Experience
            </h2>
            <div className="space-y-6">
              {content.experience.map((exp, index) => (
                <div key={index}>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-base font-medium text-gray-900">{exp.role}</h3>
                    <span className="text-xs text-gray-500">
                      {exp.start} - {exp.end || 'Present'}
                    </span>
                  </div>
                  <h4 className="text-sm text-gray-600 mb-3">
                    {exp.company}
                  </h4>
                  <ul className="space-y-1">
                    {exp.bullets.map((bullet, bulletIndex) => (
                      <li key={bulletIndex} className="text-gray-700 text-xs leading-relaxed">
                        {bullet}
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
          <section>
            <h2 className="text-lg font-medium text-gray-900 mb-4">
              Education
            </h2>
            <div className="space-y-4">
              {content.education.map((edu, index) => (
                <div key={index}>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-base font-medium text-gray-900">{edu.degree}</h3>
                    <span className="text-xs text-gray-500">
                      {edu.start} - {edu.end || 'Present'}
                    </span>
                  </div>
                  <h4 className="text-sm text-gray-600 mb-2">
                    {edu.school}
                  </h4>
                  {edu.details && edu.details.length > 0 && (
                    <ul className="space-y-1">
                      {edu.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="text-gray-700 text-xs">
                          {detail}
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
          <section>
            <h2 className="text-lg font-medium text-gray-900 mb-3">
              Additional Information
            </h2>
            <ul className="space-y-1">
              {content.extras.map((extra, index) => (
                <li key={index} className="text-gray-700 text-xs leading-relaxed">
                  {extra}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* ATS Keywords */}
        {content.ats_keywords.length > 0 && (
          <section className="pt-6 border-t border-gray-100">
            <h3 className="text-sm font-medium text-gray-900 mb-2">
              Keywords
            </h3>
            <div className="flex flex-wrap gap-1">
              {content.ats_keywords.map((keyword, index) => (
                <span
                  key={index}
                  className="text-gray-500 text-xs"
                >
                  {keyword}
                  {index < content.ats_keywords.length - 1 && <span className="mx-1">,</span>}
                </span>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
