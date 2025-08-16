import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Navigation } from "@/components/Navigation";
import { 
  Sparkles, 
  Zap, 
  FileText, 
  Download, 
  Eye, 
  BarChart3, 
  TrendingUp,
  Clock,
  Calendar,
  ArrowRight,
  Plus
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useAuth } from "@/hooks/useAuth";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUserResumes } from "../services/resumeService";
import { SkillsService } from "@/services/skillsService";
import { useToast } from "@/hooks/use-toast";
import { exportResumeToPDF } from "../lib/pdf";
import type { ResumeDocument } from "../types/resume";

// Transform skills data for the chart
const getSkillsChartData = (skills: any[]) => {
  return skills.slice(0, 5).map(skill => ({
    name: skill.skill_name,
    value: skill.score
  }));
};

const Dashboard = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [resumes, setResumes] = useState<ResumeDocument[]>([]);
  const [skills, setSkills] = useState<any[]>([]);
  const [stats, setStats] = useState({
    resumeCount: 0,
    averageScore: 0,
    totalDownloads: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user) {
      loadDashboardData();
    }
  }, [user]);

  const loadDashboardData = async () => {
    setIsLoading(true);
    try {
      // Load resumes
      if (user) {
        const userResumes = await getUserResumes(user.id);
        setResumes(userResumes);
        setStats(prev => ({ ...prev, resumeCount: userResumes.length }));
      }

      // Load skills
      const skillsResult = await SkillsService.getSkills();
      if (skillsResult.success) {
        setSkills(skillsResult.data || []);
      }

      // Get average score
      const avgScoreResult = await SkillsService.getAverageScore();
      if (avgScoreResult.success) {
        setStats(prev => ({ ...prev, averageScore: avgScoreResult.data || 0 }));
      }

      // Calculate total downloads (placeholder for now)
      setStats(prev => ({ ...prev, totalDownloads: resumes.length }));

    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load dashboard data",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateResume = () => {
    navigate("/resume-builder");
  };

  if (loading || isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-foreground-secondary">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect to auth
  }
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Main Dashboard Content */}
      <main className="pt-20 pb-8">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Welcome Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                  Welcome back, {user.user_metadata?.name || user.email?.split('@')[0] || 'User'} 👋
                </h1>
                <p className="text-lg text-foreground-secondary mt-2">
                  Here's your AI-powered workspace to build your career.
                </p>
              </div>
              <div className="hidden md:flex items-center space-x-3">
                <div className="text-right">
                  <p className="text-sm text-foreground-secondary">Last active</p>
                  <p className="text-sm font-medium text-foreground">2 hours ago</p>
                </div>
                <Avatar className="w-12 h-12">
                  <AvatarImage src="/placeholder.svg" alt="User Avatar" />
                  <AvatarFallback className="bg-gradient-to-br from-primary to-brand-secondary text-white font-semibold">
                    {user.user_metadata?.name ? 
                      user.user_metadata.name.split(' ').map(n => n[0]).join('').toUpperCase() :
                      user.email?.charAt(0).toUpperCase() || 'U'
                    }
                  </AvatarFallback>
                </Avatar>
              </div>
            </div>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-gradient-to-br from-primary/10 to-brand-secondary/10 rounded-xl p-4 border border-border">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-brand-secondary flex items-center justify-center">
                    <FileText className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stats.resumeCount}</p>
                    <p className="text-sm text-foreground-secondary">Resumes</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-accent/10 to-warning/10 rounded-xl p-4 border border-border">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent to-warning flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stats.averageScore}%</p>
                    <p className="text-sm text-foreground-secondary">Score</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-success/10 to-brand-secondary/10 rounded-xl p-4 border border-border">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-success to-brand-secondary flex items-center justify-center">
                    <Download className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stats.totalDownloads}</p>
                    <p className="text-sm text-foreground-secondary">Downloads</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-4 border border-border">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{skills.length}</p>
                    <p className="text-sm text-foreground-secondary">Skills</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Dashboard Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* AI Resume Builder Card */}
            <Card className="lg:col-span-1 hover-lift group">
              <CardHeader className="text-center pb-6">
                <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary to-brand-secondary flex items-center justify-center group-hover:shadow-glow transition-all duration-300">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
                <CardTitle className="text-2xl">AI Resume Builder</CardTitle>
                <CardDescription className="text-base">
                  Industry-ready in minutes
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <p className="text-foreground-secondary">
                  Create professional resumes with our advanced AI technology. 
                  Choose from multiple templates and get ATS-optimized content.
                </p>
                <Button variant="hero" size="lg" className="w-full text-base" onClick={handleGenerateResume}>
                  Generate Resume
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <div className="flex items-center justify-center space-x-4 text-sm text-foreground-secondary">
                  <div className="flex items-center">
                    <Zap className="w-4 h-4 mr-1 text-accent" />
                    <span>AI-Powered</span>
                  </div>
                  <div className="flex items-center">
                    <FileText className="w-4 h-4 mr-1 text-primary" />
                    <span>ATS Ready</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Skill Analysis Card */}
            <Card className="lg:col-span-2 hover-lift">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl flex items-center">
                      <BarChart3 className="w-6 h-6 mr-2 text-primary" />
                      Skill Analysis
                    </CardTitle>
                    <CardDescription>
                      Your professional skill breakdown and growth areas
                    </CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    View Full Report
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={getSkillsChartData(skills)}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis 
                        dataKey="name" 
                        stroke="hsl(var(--foreground-secondary))"
                        fontSize={12}
                      />
                      <YAxis 
                        stroke="hsl(var(--foreground-secondary))"
                        fontSize={12}
                      />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: 'hsl(var(--card))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px',
                          boxShadow: 'var(--shadow-medium)'
                        }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke="hsl(var(--primary))" 
                        strokeWidth={3}
                        dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }}
                        activeDot={{ r: 6, stroke: 'hsl(var(--primary))', strokeWidth: 2 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 grid grid-cols-2 md:grid-cols-5 gap-4">
                  {getSkillsChartData(skills).map((skill, index) => (
                    <div key={index} className="text-center">
                      <div className="text-sm font-medium text-foreground-secondary mb-1">
                        {skill.name}
                      </div>
                      <div className="text-lg font-bold text-primary">{skill.value}%</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Documents Card */}
            <Card className="lg:col-span-3 hover-lift">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl flex items-center">
                      <FileText className="w-6 h-6 mr-2 text-brand-secondary" />
                      Recent Documents
                    </CardTitle>
                    <CardDescription>
                      Your latest resumes and skill reports
                    </CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {resumes.length === 0 ? (
                    <div className="text-center py-8">
                      <FileText className="w-12 h-12 mx-auto text-foreground-secondary mb-4" />
                      <p className="text-foreground-secondary mb-4">No resumes yet</p>
                      <Button onClick={handleGenerateResume} variant="outline">
                        <Plus className="w-4 h-4 mr-2" />
                        Create Your First Resume
                      </Button>
                    </div>
                  ) : (
                    resumes.slice(0, 3).map((resume) => (
                      <div key={resume.id} className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-secondary/50 transition-colors">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-brand-secondary flex items-center justify-center">
                            <FileText className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground">{resume.title}</h4>
                            <div className="flex items-center space-x-4 text-sm text-foreground-secondary">
                              <div className="flex items-center">
                                <Calendar className="w-4 h-4 mr-1" />
                                <span>Created {new Date(resume.created_at).toLocaleDateString()}</span>
                              </div>
                              <span className="bg-success/10 text-success px-2 py-1 rounded-full text-xs font-medium capitalize">
                                {resume.style} Style
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => navigate(`/resume/${resume.id}`)}
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => {
                              try {
                                exportResumeToPDF(resume.content_json, resume.style, resume.title);
                                toast({
                                  title: "Success",
                                  description: "PDF downloaded successfully!",
                                });
                              } catch (error) {
                                toast({
                                  title: "Error",
                                  description: "Failed to download PDF",
                                  variant: "destructive",
                                });
                              }
                            }}
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </Button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;