import { notFound } from 'next/navigation';
import { InspectionForm } from '@/components/repair/inspection-form';
import { getDeviceById } from '@/lib/dummy-data';

export default function InspectionPage({ params }: { params: { id: string } }) {
  const device = getDeviceById(params.id);
  if (!device) {
    notFound();
  }

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Pre-Repair Inspection</h2>
      <InspectionForm device={device} />
    </div>
  );
}
