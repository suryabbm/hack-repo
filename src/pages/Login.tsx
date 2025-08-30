import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Car, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  AlertCircle, 
  CheckCircle,
  ArrowLeft 
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get the plan from state if redirected from pricing
  const selectedPlan = location.state?.plan || null;
  
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Form states
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });
  
  const [signupData, setSignupData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: ''
  });

  // Authentication functions with fallback
  const supabaseLogin = async (email: string, password: string) => {
    if (!isSupabaseConfigured()) {
      // Mock authentication when Supabase is not configured
      console.warn('Supabase not configured, using mock authentication');
      if (email === 'demo@example.com' && password === 'demo123') {
        return { success: true, user: { email, id: '1', user_metadata: { full_name: 'Demo User' } } };
      } else if (email.includes('@') && password.length >= 6) {
        return { success: true, user: { email, id: Date.now().toString(), user_metadata: { full_name: email.split('@')[0] } } };
      }
      throw new Error('Invalid email or password (mock mode)');
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    if (error) {
      throw new Error(error.message);
    }

    return { success: true, user: data.user };
  };

  const supabaseSignup = async (email: string, password: string, name: string) => {
    if (!isSupabaseConfigured()) {
      // Mock signup when Supabase is not configured
      console.warn('Supabase not configured, using mock signup');
      if (email.includes('@') && password.length >= 6) {
        return { success: true, user: { email, id: Date.now().toString(), user_metadata: { full_name: name } } };
      }
      throw new Error('Please check your information and try again (mock mode)');
    }

    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password,
      options: {
        data: {
          full_name: name,
        },
        // Disable email confirmation for hackathon
        emailRedirectTo: undefined,
      }
    });

    if (error) {
      throw new Error(error.message);
    }

    return { success: true, user: data.user };
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
      const result = await supabaseLogin(loginData.email, loginData.password);
      
      if (result.success) {
        setSuccess('Login successful! Redirecting...');
        
        // Redirect based on where they came from
        setTimeout(() => {
          if (selectedPlan) {
            // If they came from pricing, redirect to a success page or dashboard
            navigate('/', { state: { selectedPlan, justLoggedIn: true } });
          } else {
            navigate('/');
          }
        }, 1000);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    // Validation
    if (signupData.password !== signupData.confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }
    
    if (signupData.password.length < 6) {
      setError('Password must be at least 6 characters');
      setIsLoading(false);
      return;
    }
    
    try {
      const result = await supabaseSignup(signupData.email, signupData.password, signupData.fullName);
      
      if (result.success) {
        setSuccess('Account created successfully! Redirecting...');
        
        setTimeout(() => {
          if (selectedPlan) {
            navigate('/', { state: { selectedPlan, justSignedUp: true } });
          } else {
            navigate('/');
          }
        }, 1000);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    // For demo, we'll try to sign up first, then sign in
    setIsLoading(true);
    setError('');
    
    const demoEmail = 'demo@example.com';
    const demoPassword = 'demo123';
    
    try {
      // Try to sign in first
      try {
        const result = await supabaseLogin(demoEmail, demoPassword);
        if (result.success) {
          setSuccess('Demo login successful! Redirecting...');
          setTimeout(() => {
            if (selectedPlan) {
              navigate('/', { state: { selectedPlan, justLoggedIn: true } });
            } else {
              navigate('/');
            }
          }, 1000);
          return;
        }
      } catch (loginError) {
        // If login fails, try to create demo account
        console.log('Demo login failed, creating demo account...');
      }
      
      // If login failed, try to create the demo account
      try {
        await supabaseSignup(demoEmail, demoPassword, 'Demo User');
        // Now try to login again
        const result = await supabaseLogin(demoEmail, demoPassword);
        if (result.success) {
          setSuccess('Demo account created and logged in! Redirecting...');
          setTimeout(() => {
            if (selectedPlan) {
              navigate('/', { state: { selectedPlan, justLoggedIn: true } });
            } else {
              navigate('/');
            }
          }, 1000);
        }
      } catch (signupError: any) {
        setError(`Demo setup failed: ${signupError.message}`);
      }
    } catch (err: any) {
      setError(`Demo login failed: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-automotive-dark to-automotive-dark/80 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Car className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold gradient-text">AutoDash</h1>
          </div>
          
          {selectedPlan && (
            <div className="mb-4">
              <Alert className="border-primary/20 bg-primary/5">
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>
                  Complete your registration to get started with the <strong>{selectedPlan}</strong> plan
                </AlertDescription>
              </Alert>
            </div>
          )}
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(-1)}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </div>

        <Card className="automotive-card">
          <CardHeader>
            <CardTitle className="text-center">Welcome to AutoDash</CardTitle>
          </CardHeader>
          <CardContent>
            {/* Demo Login Button */}
            <div className="mb-6">
              <Button
                onClick={handleDemoLogin}
                disabled={isLoading}
                className="w-full mb-4 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
              >
                🚀 Quick Demo Login (No Signup Required)
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                Click above to try the app instantly {isSupabaseConfigured() ? 'with Supabase auth' : 'in demo mode'}
              </p>
              {!isSupabaseConfigured() && (
                <div className="text-xs text-yellow-600 text-center mt-2 p-2 bg-yellow-100 rounded">
                  ⚠️ Running in mock mode - add Supabase credentials to .env.local for real authentication
                </div>
              )}
            </div>

            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Or continue with your account</span>
              </div>
            </div>

            <Tabs defaultValue="login" className="space-y-4">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
              </TabsList>
              
              {/* Error/Success Messages */}
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              
              {success && (
                <Alert className="border-green-200 bg-green-50 text-green-800">
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>{success}</AlertDescription>
                </Alert>
              )}

              {/* Login Tab */}
              <TabsContent value="login">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="login-email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="login-email"
                        type="email"
                        placeholder="Enter your email"
                        value={loginData.email}
                        onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="login-password">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="login-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={loginData.password}
                        onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                        className="pl-10 pr-10"
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-1 top-1 h-8 w-8"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>
                  
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <div className="animate-spin mr-2 h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
                        Signing in...
                      </>
                    ) : (
                      'Sign In'
                    )}
                  </Button>
                </form>
              </TabsContent>

              {/* Signup Tab */}
              <TabsContent value="signup">
                <form onSubmit={handleSignup} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="signup-name">Full Name</Label>
                    <Input
                      id="signup-name"
                      type="text"
                      placeholder="Enter your full name"
                      value={signupData.fullName}
                      onChange={(e) => setSignupData({...signupData, fullName: e.target.value})}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="signup-email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="signup-email"
                        type="email"
                        placeholder="Enter your email"
                        value={signupData.email}
                        onChange={(e) => setSignupData({...signupData, email: e.target.value})}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="signup-password">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="signup-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a password (min. 6 characters)"
                        value={signupData.password}
                        onChange={(e) => setSignupData({...signupData, password: e.target.value})}
                        className="pl-10 pr-10"
                        minLength={6}
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-1 top-1 h-8 w-8"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">Confirm Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="confirm-password"
                        type="password"
                        placeholder="Confirm your password"
                        value={signupData.confirmPassword}
                        onChange={(e) => setSignupData({...signupData, confirmPassword: e.target.value})}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                  
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <div className="animate-spin mr-2 h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
                        Creating account...
                      </>
                    ) : (
                      'Create Account'
                    )}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>

            {/* Demo Credentials */}
            <div className="mt-6 p-4 bg-muted/30 rounded-lg border border-border/50">
              <h4 className="text-sm font-medium mb-2">Demo Credentials (For Testing)</h4>
              <div className="text-xs text-muted-foreground space-y-1">
                <p><strong>Email:</strong> demo@example.com</p>
                <p><strong>Password:</strong> demo123</p>
                <p className="mt-2 italic">Or use any valid email format with 6+ character password</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;