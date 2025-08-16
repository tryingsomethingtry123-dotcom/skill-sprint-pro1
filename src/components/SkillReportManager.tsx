import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { SkillReportService, Skill } from '@/services/skillReportService';
import { Loader2, Plus, Edit, Trash2, BarChart3 } from 'lucide-react';

export function SkillReportList() {
  const [skillReports, setSkillReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadSkillReports();
  }, []);

  const loadSkillReports = async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await SkillReportService.getSkillReports();
      if (result.success) {
        setSkillReports(result.data || []);
      } else {
        setError(result.error || 'Failed to load skill reports');
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this skill report?')) return;

    try {
      const result = await SkillReportService.deleteSkillReport(id);
      if (result.success) {
        setSkillReports(skillReports.filter(report => report.id !== id));
      } else {
        setError(result.error || 'Failed to delete skill report');
      }
    } catch (err) {
      setError('An unexpected error occurred');
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'expert': return 'bg-red-100 text-red-800';
      case 'advanced': return 'bg-orange-100 text-orange-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'beginner': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">My Skill Reports</h2>
        <Button onClick={() => alert('Create new skill report functionality')}>
          <Plus className="h-4 w-4 mr-2" />
          New Skill Report
        </Button>
      </div>

      {skillReports.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <BarChart3 className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-semibold mb-2">No skill reports yet</h3>
            <p className="text-gray-600 mb-4">Create your first skill assessment to track your professional growth</p>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Skill Report
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillReports.map((report) => (
            <Card key={report.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">Skill Report</CardTitle>
                    <CardDescription>
                      Created {new Date(report.created_at).toLocaleDateString()}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(report.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold mb-2">Skills ({report.skills?.length || 0})</h4>
                    <div className="flex flex-wrap gap-1">
                      {report.skills?.slice(0, 5).map((skill: Skill, index: number) => (
                        <Badge key={index} className={getLevelColor(skill.level)}>
                          {skill.name}
                        </Badge>
                      ))}
                      {report.skills && report.skills.length > 5 && (
                        <Badge variant="outline">+{report.skills.length - 5} more</Badge>
                      )}
                    </div>
                  </div>
                  
                  {report.ai_summary && (
                    <div>
                      <h4 className="font-semibold mb-2">AI Summary</h4>
                      <p className="text-sm text-gray-600 line-clamp-3">
                        {report.ai_summary}
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
