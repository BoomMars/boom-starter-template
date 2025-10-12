// app/page.tsx

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { 
  Truck, 
  Settings, 
  BarChart3, 
  Archive, 
  DollarSign,
  CheckCircle,
  Wrench,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Sparkles
} from "lucide-react";
import { authClient } from "@/app/utils/auth-client";
import { cn } from "@/lib/utils";

export default function LandingPage() {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
    setError("");
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      if (isLoginMode) {
        await authClient.signIn.email({
          email: formData.email,
          password: formData.password,
        });
      } else {
        await authClient.signUp.email({
          email: formData.email,
          password: formData.password,
          name: formData.name,
        });
      }
      
      window.location.href = "/dashboard";
    } catch (err: any) {
      setError(err.message || "การตรวจสอบสิทธิ์ล้มเหลว กรุณาลองอีกครั้ง");
    } finally {
      setIsLoading(false);
    }
  };

  const features = [
    {
      icon: <Truck className="w-5 h-5" />,
      title: "จัดการรถ",
      description: "ติดตามรถบรรทุก 40+ คัน พร้อมตำแหน่งยางแบบเห็นภาพ"
    },
    {
      icon: <Wrench className="w-5 h-5" />,
      title: "การบำรุงรักษา",
      description: "การแจ้งเตือนอัตโนมัติ การซ่อมแซม การสลับยาง"
    },
    {
      icon: <Archive className="w-5 h-5" />,
      title: "คลังสินค้า",
      description: "ติดตามคลังและวงจรชีวิตของยาง"
    },
    {
      icon: <BarChart3 className="w-5 h-5" />,
      title: "วิเคราะห์ข้อมูล",
      description: "ติดตาม ROI และการวิเคราะห์ต้นทุน"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background/95 to-muted/20">
      {/* Header */}
      <header className="border-b glass sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/80 rounded-lg flex items-center justify-center shadow-soft">
              <Truck className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                Truck Manager Pro
              </h1>
              <p className="text-xs text-muted-foreground">ระบบจัดการยางรถบรรทุก</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
          {/* Left Side - Hero */}
          <div className="space-y-6">
            <div className="space-y-4">
              {/* Enhanced Hero Title with Professional Effects */}
              <div className="relative">
                {/* Subtle background glow */}
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/10 via-transparent to-primary/5 rounded-lg blur-sm opacity-75" />
                
                <h2 className="relative text-4xl lg:text-5xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-foreground via-foreground/90 to-foreground/80 bg-clip-text text-transparent">
                    ระบบจัดการยาง
                  </span>
                  <br />
                  <span className="relative inline-block">
                    <div className="inline-flex items-center gap-2">
                      <span className="bg-gradient-to-r from-primary via-primary/90 to-primary/80 bg-clip-text text-transparent">
                        มืออาชีพ
                        
                      </span>
                      <Sparkles className="absolute -right-7 w-5 h-5 text-primary/40 animate-pulse" />
                    </div>
                  </span>
                </h2>
              </div>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                ติดตามการบำรุงรักษา เพิ่มประสิทธิภาพต้นทุน และยืดอายุการใช้งานยาง 
                ด้วยระบบจัดตารางอัตโนมัติและการวิเคราะห์ข้อมูลเชิงลึก
              </p>
            </div>

            {/* Enhanced Benefits */}
            <div className="space-y-3">
              {[
                "ติดตามตำแหน่งยางแบบเห็นภาพ",
                "การแจ้งเตือนการบำรุงรักษาอัตโนมัติ", 
                "ติดตามต้นทุนครบครัน",
                "อินเทอร์เฟซที่ใช้งานง่ายบนมือถือ"
              ].map((benefit, index) => (
                <div 
                  key={index} 
                  className="flex items-center gap-3 p-2 rounded-lg transition-all duration-300 hover:bg-success/5 group"
                >
                  <div className="w-5 h-5 rounded-full bg-success/10 flex items-center justify-center group-hover:bg-success/20 transition-colors">
                    <CheckCircle className="w-3 h-3 text-success" />
                  </div>
                  <span className="text-foreground/80 text-sm font-medium group-hover:text-foreground transition-colors">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>


          </div>

          {/* Right Side - Enhanced Login */}
          <div className="w-full max-w-md mx-auto">
            <Card className="shadow-soft-lg border-border/50 bg-card/80 backdrop-blur-sm">
              <CardHeader className="text-center space-y-2">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center mx-auto shadow-soft">
                  <Lock className="w-6 h-6 text-primary-foreground" />
                </div>
                <CardTitle className="text-2xl bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                  {isLoginMode ? "เข้าสู่ระบบ" : "สร้างบัญชี"}
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  {isLoginMode 
                    ? "เข้าสู่แดชบอร์ดของคุณ" 
                    : "เริ่มต้นจัดการรถบรรทุกของคุณ"
                  }
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <form onSubmit={handleAuth} className="space-y-4">
                  {!isLoginMode && (
                    <div className="space-y-2">
                      <Input
                        name="name"
                        placeholder="ชื่อ-นามสกุล"
                        value={formData.name}
                        onChange={handleInputChange}
                        required={!isLoginMode}
                        className="focus-ring transition-all duration-300"
                      />
                    </div>
                  )}
                  
                  <div className="relative space-y-2">
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4 transition-colors" />
                      <Input
                        name="email"
                        type="email"
                        placeholder="อีเมลของคุณ"
                        className="pl-10 focus-ring transition-all duration-300"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="relative space-y-2">
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4 transition-colors" />
                      <Input
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="รหัสผ่าน"
                        className="pl-10 pr-10 focus-ring transition-all duration-300"
                        value={formData.password}
                        onChange={handleInputChange}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {error && (
                    <Alert variant="destructive" className="animate-in slide-in-from-top-2 duration-300">
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}

                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary/80 shadow-soft transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]" 
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        กำลังดำเนินการ...
                      </div>
                    ) : (
                      isLoginMode ? "เข้าสู่ระบบ" : "สร้างบัญชี"
                    )}
                  </Button>

                  <div className="text-center pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIsLoginMode(!isLoginMode);
                        setError("");
                        setFormData({ email: "", password: "", name: "" });
                      }}
                      className="text-sm text-primary hover:text-primary/80 hover:underline transition-all duration-300"
                    >
                      {isLoginMode 
                        ? "ยังไม่มีบัญชี? สมัครสมาชิก" 
                        : "มีบัญชีแล้ว? เข้าสู่ระบบ"
                      }
                    </button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Enhanced Features */}
        <div className="mt-20 text-center space-y-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
              ฟีเจอร์หลัก
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              เครื่องมือครบครันสำหรับการจัดการยางรถบรรทุกอย่างมืออาชีพ
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="text-center group hover:shadow-soft-lg transition-all duration-500 hover:scale-[1.02] border-border/50 bg-card/80 backdrop-blur-sm"
              >
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl flex items-center justify-center text-primary mx-auto mb-4 group-hover:from-primary/20 group-hover:to-primary/10 transition-all duration-500 group-hover:scale-110">
                    {feature.icon}
                  </div>
                  <h4 className="font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}