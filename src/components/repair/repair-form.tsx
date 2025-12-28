'use client';

import { useForm, useFieldArray } from 'react-hook-form';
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlusCircle, Trash2, Upload } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { Device } from '@/lib/types';
import { Separator } from '../ui/separator';

const repairSchema = z.object({
  partsReplaced: z.array(z.object({
    part: z.string().min(1, 'Part name is required.'),
    quality: z.enum(['OEM', 'Compatible', 'Refurbished']),
  })),
  repairCompleted: z.boolean().default(false),
});

export function RepairForm({ device }: { device: Device }) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof repairSchema>>({
    resolver: zodResolver(repairSchema),
    defaultValues: {
      partsReplaced: device.repair?.partsReplaced || [{ part: '', quality: 'OEM' }],
      repairCompleted: device.status === 'Repaired',
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'partsReplaced',
  });

  function onSubmit(values: z.infer<typeof repairSchema>) {
    console.log(values);
    toast({
      title: 'Repair Progress Updated',
      description: 'The repair details have been saved.',
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Parts Replaced</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {fields.map((field, index) => (
              <div key={field.id} className="space-y-4 rounded-md border p-4">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                    control={form.control}
                    name={`partsReplaced.${index}.part`}
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Part Name</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., iPhone 13 Screen" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name={`partsReplaced.${index}.quality`}
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Part Quality</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select quality" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            <SelectItem value="OEM">OEM</SelectItem>
                            <SelectItem value="Compatible">Compatible</SelectItem>
                            <SelectItem value="Refurbished">Refurbished</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                 </div>
                 <Button type="button" variant="destructive" size="sm" onClick={() => remove(index)}>
                    <Trash2 className="h-4 w-4 mr-2" /> Remove Part
                </Button>
              </div>
            ))}
             <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => append({ part: '', quality: 'OEM' })}
            >
                <PlusCircle className="h-4 w-4 mr-2" /> Add Part
            </Button>
          </CardContent>
        </Card>
        
        <FormItem>
            <FormLabel>After-Repair Images</FormLabel>
            <FormControl>
                <div className="flex items-center justify-center w-full">
                    <label htmlFor="after-repair-dropzone" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-muted">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <Upload className="w-8 h-8 mb-4 text-muted-foreground" />
                            <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                        </div>
                        <Input id="after-repair-dropzone" type="file" className="hidden" multiple />
                    </label>
                </div> 
            </FormControl>
            <FormDescription>Upload images showing the device in working condition after repair.</FormDescription>
        </FormItem>
        
        <div className="flex items-center justify-between rounded-lg border p-4">
            <div>
                <FormLabel className='text-base'>Mark Repair as Completed</FormLabel>
                <FormDescription>Once completed, the device will move to the quality check stage.</FormDescription>
            </div>
            <Button type="submit" onClick={() => form.setValue('repairCompleted', true)}>
                Mark as Completed
            </Button>
        </div>
      </form>
    </Form>
  );
}
