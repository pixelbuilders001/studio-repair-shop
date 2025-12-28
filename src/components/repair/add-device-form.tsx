'use client';

import { useRef, useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Camera, Upload } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

const addDeviceSchema = z.object({
  model: z.string().min(1, 'Device model is required.'),
  reportedIssues: z.string().min(1, 'Please describe the reported issues.'),
  estimatedCost: z.coerce.number().min(0, 'Estimated cost must be a positive number.'),
});

export function AddDeviceForm() {
  const { toast } = useToast();
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);

  useEffect(() => {
    const getCameraPermission = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setHasCameraPermission(false);
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({video: true});
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this feature.',
        });
      }
    };

    getCameraPermission();

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    }
  }, [toast]);
  
  const form = useForm<z.infer<typeof addDeviceSchema>>({
    resolver: zodResolver(addDeviceSchema),
    defaultValues: {
      model: '',
      reportedIssues: '',
      estimatedCost: 0,
    },
  });

  function onSubmit(values: z.infer<typeof addDeviceSchema>) {
    console.log(values);
    toast({
      title: 'Device Registered',
      description: `${values.model} has been added to the assigned devices list.`,
    });
    router.push('/repair/devices');
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="model"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Device Model</FormLabel>
              <FormControl>
                <Input placeholder="e.g., iPhone 14 Pro Max, Dell XPS 15" {...field} />
              </FormControl>
              <FormDescription>
                The full name of the device.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="reportedIssues"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Reported Issues</FormLabel>
              <FormControl>
                <Textarea placeholder="e.g., Cracked screen, not turning on, etc." {...field} />
              </FormControl>
              <FormDescription>
                Describe the problem(s) with the device as reported by the customer.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="estimatedCost"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Estimated Repair Cost</FormLabel>
              <FormControl>
                <Input type="number" placeholder="100.00" {...field} />
              </FormControl>
              <FormDescription>
                Your initial estimate for the cost of repair.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="space-y-2">
            <FormLabel>Device Images</FormLabel>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Card>
                    <CardHeader className="p-4">
                        <CardTitle className="text-base">Live Capture</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                         <div className="aspect-video w-full bg-muted rounded-md overflow-hidden relative flex items-center justify-center">
                            <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                            {hasCameraPermission === false && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 p-4 text-center">
                                    <Camera className="h-8 w-8 text-muted-foreground mb-2" />
                                    <p className="text-sm font-medium">Camera not available</p>
                                    <p className="text-xs text-muted-foreground">Check browser permissions.</p>
                                </div>
                            )}
                        </div>
                        <Button type="button" className="w-full mt-4" disabled={!hasCameraPermission}>
                            <Camera className="mr-2 h-4 w-4"/> Capture Image
                        </Button>
                    </CardContent>
                </Card>
                <FormItem>
                    <FormControl>
                        <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-full border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-muted p-4">
                            <div className="flex flex-col items-center justify-center text-center">
                                <Upload className="w-8 h-8 mb-4 text-muted-foreground" />
                                <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                <p className="text-xs text-muted-foreground">Upload front and back images</p>
                            </div>
                            <Input id="dropzone-file" type="file" className="hidden" multiple />
                        </label>
                    </FormControl>
                    <FormDescription className="pt-2">Upload images of the device's current condition.</FormDescription>
                </FormItem>
             </div>
        </div>
        
        <Button type="submit" size="lg" className="w-full">Submit Device</Button>
      </form>
    </Form>
  );
}
