export type DeviceStatus = 'Pending Inspection' | 'In Repair' | 'Repaired' | 'Inspection Approved';

export type PartQuality = 'OEM' | 'Compatible' | 'Refurbished';

export interface RepairHistoryLog {
  id: string;
  timestamp: string;
  action: string;
  technician: string;
  notes?: string;
}

export interface Device {
  id: string;
  model: string;
  imageId: string;
  reportedIssues: string[];
  expectedPrice: number;
  slaDeadline: string;
  status: DeviceStatus;
  deviceType?: 'Phone' | 'Laptop';
  serialNumber?: string;
  inspection?: {
    conditionChecklist: { [key: string]: boolean };
    actualIssues: string[];
    beforeRepairImages: string[];
    revisedCost?: number;
  };
  repair?: {
    partsReplaced: { part: string; quality: PartQuality }[];
    afterRepairImages: string[];
  };
  history: RepairHistoryLog[];
}

export interface RepairPartner {
  id: string;
  storeName: string;
  technicianName: string;
}

export interface Reputation {
  qualityScore: number;
  slaAdherence: number;
  returnRate: number;
  transparencyScore: number;
}
