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
  EyeOff
} from "lucide-react";
import { authClient } from "@/app/utils/auth-client";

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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Truck className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">TireManager Pro</h1>
              <p className="text-xs text-gray-600">ระบบจัดการยางรถบรรทุก</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
          {/* Left Side - Hero */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold text-gray-900">
                ระบบจัดการยาง <span className="text-primary">มืออาชีพ</span>
              </h2>
              <p className="text-lg text-gray-600">
                ติดตามการบำรุงรักษา เพิ่มประสิทธิภาพต้นทุน และยืดอายุการใช้งานยาง 
                ด้วยระบบจัดตารางอัตโนมัติและการวิเคราะห์ข้อมูลเชิงลึก
              </p>
            </div>

            {/* Benefits */}
            <div className="space-y-2">
              {[
                "ติดตามตำแหน่งยางแบบเห็นภาพ",
                "การแจ้งเตือนการบำรุงรักษาอัตโนมัติ", 
                "ติดตามต้นทุนครบครัน",
                "อินเทอร์เฟซที่ใช้งานง่ายบนมือถือ"
              ].map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-gray-700 text-sm">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Login */}
          <div className="w-full max-w-md mx-auto">
            <Card className="shadow-lg">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">
                  {isLoginMode ? "เข้าสู่ระบบ" : "สร้างบัญชี"}
                </CardTitle>
                <CardDescription>
                  {isLoginMode 
                    ? "เข้าสู่แดชบอร์ดของคุณ" 
                    : "เริ่มต้นจัดการรถบรรทุกของคุณ"
                  }
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <form onSubmit={handleAuth} className="space-y-4">
                  {!isLoginMode && (
                    <div>
                      <Input
                        name="name"
                        placeholder="ชื่อ-นามสกุล"
                        value={formData.name}
                        onChange={handleInputChange}
                        required={!isLoginMode}
                      />
                    </div>
                  )}
                  
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      name="email"
                      type="email"
                      placeholder="อีเมลของคุณ"
                      className="pl-10"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="รหัสผ่าน"
                      className="pl-10 pr-10"
                      value={formData.password}
                      onChange={handleInputChange}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  {error && (
                    <Alert variant="destructive">
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}

                  <Button 
                    type="submit" 
                    className="w-full" 
                    disabled={isLoading}
                  >
                    {isLoading ? "กำลังดำเนินการ..." : (isLoginMode ? "เข้าสู่ระบบ" : "สร้างบัญชี")}
                  </Button>

                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => {
                        setIsLoginMode(!isLoginMode);
                        setError("");
                        setFormData({ email: "", password: "", name: "" });
                      }}
                      className="text-sm text-primary hover:underline"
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

        {/* Features */}
        <div className="mt-16 text-center space-y-8">
          <h3 className="text-2xl font-bold text-gray-900">ฟีเจอร์หลัก</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((feature, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary mx-auto mb-3">
                    {feature.icon}
                  </div>
                  <h4 className="font-semibold mb-2">{feature.title}</h4>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}