'use client';

import { useForm } from 'react-hook-form';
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
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Camera, Upload } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { Device } from '@/lib/types';

const inspectionSchema = z.object({
  condition: z.object({
    screen: z.boolean().default(false),
    battery: z.boolean().default(false),
    ports: z.boolean().default(false),
    buttons: z.boolean().default(false),
    cameras: z.boolean().default(false),
    speakers: z.boolean().default(false),
  }),
  actualIssues: z.string().min(1, 'Please describe the issues found.'),
  revisedCost: z.coerce.number().optional(),
});

const conditionChecks = [
    { id: 'screen', label: 'Screen/Display' },
    { id: 'battery', label: 'Battery Health' },
    { id: 'ports', label: 'Charging/Data Ports' },
    { id: 'buttons', label: 'Physical Buttons' },
    { id: 'cameras', label: 'Cameras (Front/Back)' },
    { id: 'speakers', label: 'Speakers/Microphone' },
] as const;

export function InspectionForm({ device }: { device: Device }) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof inspectionSchema>>({
    resolver: zodResolver(inspectionSchema),
    defaultValues: {
      condition: {
        screen: device.inspection?.conditionChecklist?.Screen || false,
        battery: device.inspection?.conditionChecklist?.Battery || false,
        ports: device.inspection?.conditionChecklist?.Ports || false,
        buttons: device.inspection?.conditionChecklist?.Buttons || false,
        cameras: device.inspection?.conditionChecklist?.Cameras || false,
        speakers: false,
      },
      actualIssues: device.inspection?.actualIssues.join(', ') || '',
      revisedCost: device.inspection?.revisedCost || undefined,
    },
  });

  function onSubmit(values: z.infer<typeof inspectionSchema>) {
    console.log(values);
    toast({
      title: 'Inspection Submitted',
      description: 'The inspection report has been submitted for approval.',
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Device Condition Checklist</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {conditionChecks.map((item) => (
                <FormField
                key={item.id}
                control={form.control}
                name={`condition.${item.id}`}
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel>{item.label}</FormLabel>
                    </div>
                  </FormItem>
                )}
              />
            ))}
          </CardContent>
        </Card>

        <FormField
          control={form.control}
          name="actualIssues"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Actual Issues Found</FormLabel>
              <FormControl>
                <Textarea placeholder="e.g., Cracked screen, battery degradation, water damage..." {...field} />
              </FormControl>
              <FormDescription>
                Provide a detailed description of all issues identified during inspection.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormItem>
            <FormLabel>Before-Repair Images</FormLabel>
            <FormControl>
                <div className="flex items-center justify-center w-full">
                    <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-muted">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <Upload className="w-8 h-8 mb-4 text-muted-foreground" />
                            <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                            <p className="text-xs text-muted-foreground">SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
                        </div>
                        <Input id="dropzone-file" type="file" className="hidden" multiple />
                    </label>
                </div> 
            </FormControl>
            <FormDescription>Upload images showing the device's condition before any repairs.</FormDescription>
        </FormItem>

        <FormField
          control={form.control}
          name="revisedCost"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Revised Repair Cost (Optional)</FormLabel>
              <FormControl>
                <Input type="number" placeholder={device.expectedPrice.toFixed(2)} {...field} />
              </FormControl>
              <FormDescription>
                Update the cost if the actual issues differ from the reported ones. Leave blank if no change.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <Button type="submit">Submit Inspection for Approval</Button>
      </form>
    </Form>
  );
}
