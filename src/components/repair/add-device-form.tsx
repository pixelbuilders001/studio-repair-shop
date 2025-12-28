'use client';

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
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '../ui/checkbox';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { useState } from 'react';

const commonIssues = {
  phone: [
    { id: 'cracked-screen', label: 'Cracked Screen' },
    { id: 'battery-issues', label: 'Battery Issues' },
    { id: 'wont-turn-on', label: 'Won\'t Turn On' },
    { id: 'charging-port', label: 'Charging Port Problem' },
    { id: 'water-damage', label: 'Water Damage' },
    { id: 'camera-issues', label: 'Camera Not Working' },
  ],
  laptop: [
    { id: 'wont-turn-on', label: 'Won\'t Turn On' },
    { id: 'slow-performance', label: 'Slow Performance' },
    { id: 'broken-screen', label: 'Broken Screen' },
    { id: 'keyboard-issues', label: 'Keyboard Not Working' },
    { id: 'battery-wont-charge', label: 'Battery Won\'t Charge' },
    { id: 'overheating', label: 'Overheating' },
  ]
} as const;


const addDeviceSchema = z.object({
  model: z.string().min(1, 'Device model is required.'),
  deviceType: z.enum(['phone', 'laptop'], { required_error: "You must select a device type."}),
  serialNumber: z.string().optional(),
  issues: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: 'You have to select at least one issue.',
  }),
  otherIssues: z.string().optional(),
  estimatedCost: z.coerce.number().min(0, 'Estimated cost must be a positive number.'),
});

export function AddDeviceForm() {
  const { toast } = useToast();
  const router = useRouter();
  const [deviceType, setDeviceType] = useState<'phone' | 'laptop' | undefined>();

  const form = useForm<z.infer<typeof addDeviceSchema>>({
    resolver: zodResolver(addDeviceSchema),
    defaultValues: {
      model: '',
      serialNumber: '',
      issues: [],
      otherIssues: '',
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

  const selectedIssues = deviceType ? commonIssues[deviceType] : [];

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="deviceType"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>Device Type</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={(value: 'phone' | 'laptop') => {
                    field.onChange(value);
                    setDeviceType(value);
                    form.setValue('issues', []); // Reset issues on type change
                  }}
                  defaultValue={field.value}
                  className="flex flex-col space-y-1"
                >
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="phone" />
                    </FormControl>
                    <FormLabel className="font-normal">Phone</FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="laptop" />
                    </FormControl>
                    <FormLabel className="font-normal">Laptop</FormLabel>
                  </FormItem>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="model"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Device Model</FormLabel>
              <FormControl>
                <Input placeholder="e.g., iPhone 14 Pro, Dell XPS 15" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="serialNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Serial Number (Optional)</FormLabel>
              <FormControl>
                <Input placeholder="e.g., C02G81234567" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {deviceType && (
          <FormField
            control={form.control}
            name="issues"
            render={() => (
              <FormItem>
                <div className="mb-4">
                  <FormLabel className="text-base">Reported Issues</FormLabel>
                  <FormDescription>
                    Select the problems reported by the customer.
                  </FormDescription>
                </div>
                 <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {selectedIssues.map((issue) => (
                    <FormField
                        key={issue.id}
                        control={form.control}
                        name="issues"
                        render={({ field }) => {
                        return (
                            <FormItem
                            key={issue.id}
                            className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4"
                            >
                            <FormControl>
                                <Checkbox
                                checked={field.value?.includes(issue.label)}
                                onCheckedChange={(checked) => {
                                    return checked
                                    ? field.onChange([...field.value, issue.label])
                                    : field.onChange(
                                        field.value?.filter(
                                        (value) => value !== issue.label
                                        )
                                    )
                                }}
                                />
                            </FormControl>
                            <FormLabel className="font-normal">
                                {issue.label}
                            </FormLabel>
                            </FormItem>
                        )
                        }}
                    />
                    ))}
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
        )}


        <FormField
          control={form.control}
          name="otherIssues"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Other Issues</FormLabel>
              <FormControl>
                <Textarea placeholder="Describe any other issues not listed above." {...field} />
              </FormControl>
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
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="space-y-2">
            <FormLabel>Device Images</FormLabel>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormItem>
                    <FormControl>
                        <label htmlFor="dropzone-file-front" className="flex flex-col items-center justify-center w-full h-full border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-muted p-4">
                            <div className="flex flex-col items-center justify-center text-center">
                                <Upload className="w-8 h-8 mb-4 text-muted-foreground" />
                                <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                <p className="text-xs text-muted-foreground">Upload front image</p>
                            </div>
                            <Input id="dropzone-file-front" type="file" className="hidden" />
                        </label>
                    </FormControl>
                </FormItem>
                <FormItem>
                    <FormControl>
                        <label htmlFor="dropzone-file-back" className="flex flex-col items-center justify-center w-full h-full border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-muted p-4">
                            <div className="flex flex-col items-center justify-center text-center">
                                <Upload className="w-8 h-8 mb-4 text-muted-foreground" />
                                <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                <p className="text-xs text-muted-foreground">Upload back image</p>
                            </div>
                            <Input id="dropzone-file-back" type="file" className="hidden" />
                        </label>
                    </FormControl>
                </FormItem>
             </div>
             <FormDescription>Upload images of the device's front and back.</FormDescription>
        </div>
        
        <Button type="submit" size="lg" className="w-full">Submit Device</Button>
      </form>
    </Form>
  );
}
