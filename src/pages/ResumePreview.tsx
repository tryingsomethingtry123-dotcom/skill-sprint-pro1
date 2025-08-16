import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { ArrowLeft, Download, Edit } from 'lucide-react';
import { ModernTemplate } from '../components/resume/templates/Modern';
import { ClassicTemplate } from '../components/resume/templates/Classic';
import { MinimalTemplate } from '../components/resume/templates/Minimal';
import { getResumeById } from '../services/resumeService';
import { exportResumeToPDF } from '../lib/pdf';
import { useAuth } from '../hooks/useAuth';
import type { ResumeDocument, ResumeStyle } from '../types/resume';

const ResumePreview: React.FC = () => {
  const { resumeId } = useParams<{ resumeId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [resume, setResume] = useState<ResumeDocument | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<ResumeStyle>('modern');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (resumeId) {
      loadResume();
    }
  }, [resumeId]);

  const loadResume = async () => {
    if (!resumeId) return;

    try {
      setLoading(true);
      const resumeData = await getResumeById(resumeId);
      if (resumeData) {
        setResume(resumeData);
        setSelectedTemplate(resumeData.style);
      } else {
        toast.error('Resume not found');
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Error loading resume:', error);
      toast.error('Failed to load resume');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = () => {
    if (!resume) {
      toast.error('No resume to download');
      return;
    }

    try {
      exportResumeToPDF(resume.content_json, selectedTemplate, resume.title);
      toast.success('PDF downloaded successfully!');
    } catch (error) {
      console.error('PDF export error:', error);
      toast.error('Failed to generate PDF');
    }
  };

  const handleEditResume = () => {
    navigate(`/resume-builder?resume=${resumeId}`);
  };

  const renderTemplate = () => {
    if (!resume) return null;

    switch (selectedTemplate) {
      case 'modern':
        return <ModernTemplate content={resume.content_json} />;
      case 'classic':
        return <ClassicTemplate content={resume.content_json} />;
      case 'minimal':
        return <MinimalTemplate content={resume.content_json} />;
      default:
        return <ModernTemplate content={resume.content_json} />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading resume...</p>
        </div>
      </div>
    );
  }

  if (!resume) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Resume not found</h1>
          <Button onClick={() => navigate('/dashboard')}>
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate('/dashboard')}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{resume.title}</h1>
              <p className="text-gray-600">
                Created on {new Date(resume.created_at).toLocaleDateString()}
              </p>
            </div>
            
            <div className="flex gap-3">
              <Button variant="outline" onClick={handleEditResume}>
                <Edit className="w-4 h-4 mr-2" />
                Edit Resume
              </Button>
              <Button onClick={handleDownloadPDF}>
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
            </div>
          </div>
        </div>

        {/* Template Selection */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Choose Template</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              {(['modern', 'classic', 'minimal'] as ResumeStyle[]).map((style) => (
                <Button
                  key={style}
                  variant={selectedTemplate === style ? 'default' : 'outline'}
                  onClick={() => setSelectedTemplate(style)}
                  className="capitalize"
                >
                  {style}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Resume Preview */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          {renderTemplate()}
        </div>
      </div>
    </div>
  );
};

export default ResumePreview;
