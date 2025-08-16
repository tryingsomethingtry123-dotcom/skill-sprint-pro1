import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Navigation } from "@/components/Navigation";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Mail, Lock, User, Github, Chrome } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

const Auth = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [signInData, setSignInData] = useState({ email: "", password: "" });
  const [signUpData, setSignUpData] = useState({ name: "", email: "", password: "" });
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="min-h-screen pt-16 grid lg:grid-cols-2">
        {/* Left Side - Illustration */}
        <div className="hidden lg:flex items-center justify-center bg-gradient-to-br from-primary/5 to-brand-secondary/5 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iYSIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVHJhbnNmb3JtPSJyb3RhdGUoNDUpIj48cmVjdCB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIGZpbGw9InJnYmEoMzcsOTksOTksMC4wNSkiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjYSkiLz48L3N2Zz4=')] opacity-30"></div>
          
          <div className="relative z-10 max-w-md text-center space-y-8">
            <div className="relative">
              <img 
                src={heroImage} 
                alt="Resume preview mockup"
                className="w-full max-w-sm mx-auto rounded-2xl shadow-large hover-lift"
              />
              <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-medium p-3 animate-pulse">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-success rounded-full"></div>
                  <span className="text-sm font-medium">AI Generated</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-foreground">
                Join <span className="text-gradient-primary">10,000+</span> Professionals
              </h2>
              <p className="text-foreground-secondary">
                Create stunning resumes that get you hired. Our AI-powered platform 
                helps you stand out in today's competitive job market.
              </p>
            </div>
          </div>
        </div>
        
        {/* Right Side - Auth Forms */}
        <div className="flex items-center justify-center p-8">
          <div className="w-full max-w-md space-y-8">
            {/* Back Button */}
            <Button variant="ghost" size="sm" asChild className="mb-4">
              <Link to="/" className="flex items-center">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Link>
            </Button>
            
            {/* Glass Card */}
            <Card className="glass shadow-large border-border-secondary">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-bold">Welcome to SkillSprint</CardTitle>
                <CardDescription>
                  Create your account or sign in to start building amazing resumes
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <Tabs defaultValue="signin" className="space-y-6">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="signin">Sign In</TabsTrigger>
                    <TabsTrigger value="signup">Sign Up</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="signin" className="space-y-4">
                    <form onSubmit={async (e) => {
                      e.preventDefault();
                      setIsLoading(true);
                      const result = await signIn(signInData);
                      setIsLoading(false);
                      
                      if (result.success) {
                        toast({
                          title: "Success!",
                          description: "Signed in successfully. Redirecting to dashboard...",
                        });
                        navigate("/dashboard");
                      } else {
                        toast({
                          title: "Error",
                          description: result.error || "Failed to sign in",
                          variant: "destructive",
                        });
                      }
                    }} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="signin-email">Email</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-3 h-4 w-4 text-foreground-tertiary" />
                          <Input 
                            id="signin-email" 
                            type="email" 
                            placeholder="Enter your email"
                            className="pl-10 glass"
                            value={signInData.email}
                            onChange={(e) => setSignInData({ ...signInData, email: e.target.value })}
                            required
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="signin-password">Password</Label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-3 h-4 w-4 text-foreground-tertiary" />
                          <Input 
                            id="signin-password" 
                            type="password" 
                            placeholder="Enter your password"
                            className="pl-10 glass"
                            value={signInData.password}
                            onChange={(e) => setSignInData({ ...signInData, password: e.target.value })}
                            required
                          />
                        </div>
                      </div>
                      
                      <Button 
                        type="submit" 
                        variant="hero" 
                        className="w-full" 
                        disabled={isLoading}
                      >
                        {isLoading ? "Signing in..." : "Sign In"}
                      </Button>
                    </form>
                    
                    <div className="text-center">
                      <Button variant="link" size="sm">
                        Forgot your password?
                      </Button>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="signup" className="space-y-4">
                    <form onSubmit={async (e) => {
                      e.preventDefault();
                      setIsLoading(true);
                      const result = await signUp(signUpData);
                      setIsLoading(false);
                      
                      if (result.success) {
                        toast({
                          title: "Success!",
                          description: "Account created successfully. Please check your email to verify your account.",
                        });
                        // Switch to sign in tab after successful signup
                        const signInTab = document.querySelector('[value="signin"]') as HTMLElement;
                        if (signInTab) signInTab.click();
                      } else {
                        toast({
                          title: "Error",
                          description: result.error || "Failed to create account",
                          variant: "destructive",
                        });
                      }
                    }} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="signup-name">Full Name</Label>
                        <div className="relative">
                          <User className="absolute left-3 top-3 h-4 w-4 text-foreground-tertiary" />
                          <Input 
                            id="signup-name" 
                            type="text" 
                            placeholder="Enter your full name"
                            className="pl-10 glass"
                            value={signUpData.name}
                            onChange={(e) => setSignUpData({ ...signUpData, name: e.target.value })}
                            required
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="signup-email">Email</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-3 h-4 w-4 text-foreground-tertiary" />
                          <Input 
                            id="signup-email" 
                            type="email" 
                            placeholder="Enter your email"
                            className="pl-10 glass"
                            value={signUpData.email}
                            onChange={(e) => setSignUpData({ ...signUpData, email: e.target.value })}
                            required
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="signup-password">Password</Label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-3 h-4 w-4 text-foreground-tertiary" />
                          <Input 
                            id="signup-password" 
                            type="password" 
                            placeholder="Create a password"
                            className="pl-10 glass"
                            value={signUpData.password}
                            onChange={(e) => setSignUpData({ ...signUpData, password: e.target.value })}
                            required
                          />
                        </div>
                      </div>
                      
                      <Button 
                        type="submit" 
                        variant="hero" 
                        className="w-full" 
                        disabled={isLoading}
                      >
                        {isLoading ? "Creating account..." : "Create Account"}
                      </Button>
                    </form>
                  </TabsContent>
                </Tabs>
                
                {/* Social Login */}
                <div className="mt-6">
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-border"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-card text-foreground-secondary">Or continue with</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 mt-4">
                    <Button variant="outline" size="sm" className="glass">
                      <Github className="w-4 h-4 mr-2" />
                      GitHub
                    </Button>
                    <Button variant="outline" size="sm" className="glass">
                      <Chrome className="w-4 h-4 mr-2" />
                      Google
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <p className="text-center text-sm text-foreground-secondary">
              By signing up, you agree to our{" "}
              <Button variant="link" size="sm" className="p-0 h-auto">Terms of Service</Button>
              {" "}and{" "}
              <Button variant="link" size="sm" className="p-0 h-auto">Privacy Policy</Button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;