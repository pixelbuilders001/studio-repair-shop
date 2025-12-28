import { Badge } from "@/components/ui/badge";
import type { DeviceStatus } from "@/lib/types";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const badgeVariants = cva(
  "capitalize",
  {
    variants: {
      status: {
        "Pending Inspection": "bg-yellow-100 text-yellow-800 border-yellow-300 hover:bg-yellow-200 dark:bg-yellow-900/50 dark:text-yellow-200 dark:border-yellow-700",
        "In Repair": "bg-blue-100 text-blue-800 border-blue-300 hover:bg-blue-200 dark:bg-blue-900/50 dark:text-blue-200 dark:border-blue-700",
        "Repaired": "bg-green-100 text-green-800 border-green-300 hover:bg-green-200 dark:bg-green-900/50 dark:text-green-200 dark:border-green-700",
        "Inspection Approved": "bg-indigo-100 text-indigo-800 border-indigo-300 hover:bg-indigo-200 dark:bg-indigo-900/50 dark:text-indigo-200 dark:border-indigo-700",
      },
    },
    defaultVariants: {
      status: "Pending Inspection",
    },
  }
);

interface StatusBadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {
    status: DeviceStatus;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
    return <Badge className={cn(badgeVariants({ status }), className)}>{status}</Badge>;
}
