import type { Device, RepairPartner, Reputation, RepairHistoryLog } from './types';

export const repairPartner: RepairPartner = {
  id: 'rp_1',
  storeName: 'Gadget Gurus',
  technicianName: 'Alex Doe',
};

export const reputation: Reputation = {
  qualityScore: 95,
  slaAdherence: 98,
  returnRate: 3,
  transparencyScore: 92,
};

const generateHistory = (deviceId: string, status: Device['status']): RepairHistoryLog[] => {
  const now = new Date();
  const history: RepairHistoryLog[] = [
    { id: `hist_${deviceId}_1`, timestamp: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(), action: 'Device assigned', technician: 'Platform' },
  ];

  if (status === 'Pending Inspection') return history;

  history.push({ id: `hist_${deviceId}_2`, timestamp: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(), action: 'Inspection submitted', technician: 'Alex Doe', notes: 'Found additional water damage.' });
  if (status === 'Inspection Approved') {
     history.push({ id: `hist_${deviceId}_3`, timestamp: new Date(now.getTime() - 20 * 60 * 60 * 1000).toISOString(), action: 'Inspection approved', technician: 'Platform' });
     return history;
  }

  history.push({ id: `hist_${deviceId}_3`, timestamp: new Date(now.getTime() - 20 * 60 * 60 * 1000).toISOString(), action: 'Inspection approved', technician: 'Platform' });
  history.push({ id: `hist_${deviceId}_4`, timestamp: new Date(now.getTime() - 18 * 60 * 60 * 1000).toISOString(), action: 'Repair started', technician: 'Alex Doe' });
  
  if (status === 'In Repair') return history;

  history.push({ id: `hist_${deviceId}_5`, timestamp: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(), action: 'Repair completed', technician: 'Alex Doe' });

  return history;
};

export const devices: Device[] = [
  {
    id: 'dev_001',
    model: 'iPhone 13 Pro',
    imageId: 'dev_001',
    reportedIssues: ['Cracked screen', 'Battery draining quickly'],
    expectedPrice: 250,
    slaDeadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'In Repair',
    history: generateHistory('001', 'In Repair'),
    inspection: {
      conditionChecklist: { 'Screen': true, 'Battery': true, 'Ports': false, 'Buttons': false, 'Cameras': false },
      actualIssues: ['Cracked screen', 'Battery degradation', 'Minor water damage'],
      beforeRepairImages: ['dev_001_before_1', 'dev_001_before_2'],
      revisedCost: 320,
    },
    repair: {
      partsReplaced: [
        { part: 'Screen', quality: 'OEM' },
        { part: 'Battery', quality: 'OEM' },
      ],
      afterRepairImages: [],
    }
  },
  {
    id: 'dev_002',
    model: 'Samsung Galaxy S22',
    imageId: 'dev_002',
    reportedIssues: ['Won\'t turn on'],
    expectedPrice: 180,
    slaDeadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'Pending Inspection',
    history: generateHistory('002', 'Pending Inspection'),
  },
  {
    id: 'dev_003',
    model: 'Google Pixel 6',
    imageId: 'dev_003',
    reportedIssues: ['Charging port loose'],
    expectedPrice: 90,
    slaDeadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'Repaired',
    history: generateHistory('003', 'Repaired'),
    inspection: {
      conditionChecklist: { 'Screen': false, 'Battery': false, 'Ports': true, 'Buttons': false, 'Cameras': false },
      actualIssues: ['Charging port damaged'],
      beforeRepairImages: ['dev_003_before'],
      revisedCost: 90,
    },
    repair: {
      partsReplaced: [{ part: 'Charging Port Assembly', quality: 'Compatible' }],
      afterRepairImages: ['dev_003_after'],
    }
  },
  {
    id: 'dev_004',
    model: 'MacBook Pro 14" 2021',
    imageId: 'dev_004',
    reportedIssues: ['Keyboard not working', 'Trackpad erratic'],
    expectedPrice: 400,
    slaDeadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'Inspection Approved',
    history: generateHistory('004', 'Inspection Approved'),
    inspection: {
      conditionChecklist: { 'Screen': false, 'Battery': false, 'Ports': false, 'Keyboard': true, 'Trackpad': true },
      actualIssues: ['Keyboard replacement needed', 'Trackpad cable corroded', 'Logic board cleaning'],
      beforeRepairImages: ['dev_004_before'],
      revisedCost: 550,
    }
  },
];

export const recentActivity: RepairHistoryLog[] = devices.flatMap(d => d.history).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).slice(0, 5);

export const getDeviceById = (id: string): Device | undefined => {
  return devices.find(device => device.id === id);
};
