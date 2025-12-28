import { notFound } from 'next/navigation';
import { RepairForm } from '@/components/repair/repair-form';
import { getDeviceById } from '@/lib/dummy-data';

export default function RepairPage({ params }: { params: { id: string } }) {
  const device = getDeviceById(params.id);
  if (!device) {
    notFound();
  }

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Repair Progress</h2>
      <RepairForm device={device} />
    </div>
  );
}
