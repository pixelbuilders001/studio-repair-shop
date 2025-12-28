'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { KeyRound, Phone } from 'lucide-react';
import { getPlaceholderImageById } from '@/lib/placeholder-images';
import { Logo } from '@/components/logo';

export default function LoginPage() {
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const router = useRouter();
  const bgImage = getPlaceholderImageById('login-background');

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone) {
      setStep('otp');
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock OTP verification
    router.push('/repair/dashboard');
  };

  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2 xl:min-h-screen">
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
            <Logo className="justify-center text-2xl" />
            <h1 className="text-3xl font-bold">Partner Login</h1>
            <p className="text-balance text-muted-foreground">
              Enter your phone number to access your dashboard
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">
                {step === 'phone' ? 'Welcome Back' : 'Enter OTP'}
              </CardTitle>
              <CardDescription>
                {step === 'phone'
                  ? 'Please enter your registered phone number.'
                  : `An OTP has been sent to ${phone}.`}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {step === 'phone' ? (
                <form onSubmit={handleSendOtp} className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+1 (555) 123-4567"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <Button type="submit" className="w-full">
                    Send OTP
                  </Button>
                </form>
              ) : (
                <form onSubmit={handleLogin} className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="otp">One-Time Password</Label>
                     <div className="relative">
                       <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input id="otp" type="text" required placeholder="_ _ _ _ _ _" className="pl-10 tracking-[0.5em] text-center" />
                     </div>
                  </div>
                  <Button type="submit" className="w-full">
                    Login
                  </Button>
                  <Button variant="link" size="sm" onClick={() => setStep('phone')}>
                    Use a different number
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
      <div className="hidden bg-muted lg:block relative">
        {bgImage && (
            <Image
                src={bgImage.imageUrl}
                alt={bgImage.description}
                data-ai-hint={bgImage.imageHint}
                fill
                className="object-cover"
            />
        )}
      </div>
    </div>
  );
}
