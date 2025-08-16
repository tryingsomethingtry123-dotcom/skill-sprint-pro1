import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { Navigation } from "@/components/Navigation";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Zap, Shield, Clock, Download, Star } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
import instantStyling from "@/assets/instant-styling.jpg";
import secureStorage from "@/assets/secure-storage.jpg";

const Landing = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <AnimatedBackground />
        
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-brand-secondary/5" />
        
        <div className="relative z-10 container mx-auto px-4 lg:px-8 pt-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                  <Sparkles className="w-4 h-4 mr-2" />
                  AI-Powered Resume Builder
                </div>
                
                <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                  Sprint to Your{" "}
                  <span className="text-gradient-primary">Dream Career.</span>
                </h1>
                
                <p className="text-xl text-foreground-secondary max-w-lg">
                  Generate industry-ready resumes and skill reports in minutes using AI. 
                  Stand out with professional designs that get you hired.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button variant="hero" size="lg" className="text-base" asChild>
                  <Link to="/auth">
                    Get Started Free
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="text-base" asChild>
                  <Link to="#features">
                    Learn More
                  </Link>
                </Button>
              </div>
              
              <div className="flex items-center justify-center lg:justify-start space-x-6 text-sm text-foreground-secondary">
                <div className="flex items-center">
                  <Star className="w-4 h-4 text-accent mr-1" fill="currentColor" />
                  <span>No Credit Card</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 text-accent mr-1" />
                  <span>2 Min Setup</span>
                </div>
                <div className="flex items-center">
                  <Download className="w-4 h-4 text-accent mr-1" />
                  <span>PDF Export</span>
                </div>
              </div>
            </div>
            
            {/* Right Content - Hero Image */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl shadow-large">
                <img 
                  src={heroImage} 
                  alt="AI-powered resume generation interface"
                  className="w-full h-auto object-cover hover-lift"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              
              {/* Floating Cards */}
              <div className="absolute -top-6 -right-6 bg-white rounded-xl shadow-medium p-4 animate-pulse">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-success rounded-full"></div>
                  <span className="text-sm font-medium">Resume Generated</span>
                </div>
              </div>
              
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-medium p-4 animate-pulse" style={{ animationDelay: '1s' }}>
                <div className="flex items-center space-x-2">
                  <Zap className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">AI Optimized</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section id="features" className="py-24 bg-background-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              Why Choose <span className="text-gradient-primary">SkillSprint?</span>
            </h2>
            <p className="text-xl text-foreground-secondary max-w-2xl mx-auto">
              Experience the future of resume creation with our cutting-edge AI technology
              and intuitive design tools.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <Card className="hover-lift group">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary to-brand-secondary flex items-center justify-center group-hover:shadow-glow transition-all duration-300">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl">AI-Powered Generation</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="mb-4 overflow-hidden rounded-lg">
                  <img 
                    src={heroImage} 
                    alt="AI-powered resume generation"
                    className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardDescription className="text-base">
                  Let our advanced AI analyze your skills and experience to create 
                  compelling, ATS-optimized content that stands out to recruiters.
                </CardDescription>
              </CardContent>
            </Card>
            
            {/* Feature 2 */}
            <Card className="hover-lift group">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-accent to-warning flex items-center justify-center group-hover:shadow-glow transition-all duration-300">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl">Instant Styling</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="mb-4 overflow-hidden rounded-lg">
                  <img 
                    src={instantStyling} 
                    alt="Multiple resume template styles"
                    className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardDescription className="text-base">
                  Choose from modern, minimal, or creative templates. Our smart styling 
                  engine ensures perfect formatting every time.
                </CardDescription>
              </CardContent>
            </Card>
            
            {/* Feature 3 */}
            <Card className="hover-lift group">
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-brand-secondary to-success flex items-center justify-center group-hover:shadow-glow transition-all duration-300">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl">Secure Cloud Storage</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="mb-4 overflow-hidden rounded-lg">
                  <img 
                    src={secureStorage} 
                    alt="Secure cloud storage for resumes"
                    className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardDescription className="text-base">
                  Your resumes are securely stored in the cloud with enterprise-grade 
                  encryption. Access them anywhere, anytime.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-brand-secondary"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iYSIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVHJhbnNmb3JtPSJyb3RhdGUoNDUpIj48cmVjdCB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNhKSIvPjwvc3ZnPg==')] opacity-20"></div>
        
        <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              Ready to Land Your Dream Job?
            </h2>
            <p className="text-xl text-white/90">
              Join thousands of professionals who've already accelerated their careers with SkillSprint.
              Create your first AI-powered resume in minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="accent" size="lg" className="text-base" asChild>
                <Link to="/auth">
                  Start Building Now
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="text-base border-white text-white hover:bg-white hover:text-primary" asChild>
                <Link to="/dashboard">
                  View Demo
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-brand-secondary rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">SkillSprint</span>
            </div>
            <div className="text-center md:text-right text-white/70">
              <p>&copy; 2024 SkillSprint. All rights reserved.</p>
              <p className="text-sm mt-1">Sprint to your dream career with AI.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;