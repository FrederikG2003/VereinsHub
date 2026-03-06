import { Badge } from "./badge";

interface StatusBadgeProps {
    status: 'active' | 'inactive' | 'suspended' | 'pending' | 'approved' | 'rejected' | string;
}

export function StatusBadge({ status }: StatusBadgeProps) {
    let colorClass = "bg-gray-100 text-gray-800 hover:bg-gray-200 border-gray-200";
    let displayLabel = status;

    switch (status.toLowerCase()) {
        case 'active':
        case 'approved':
            colorClass = "bg-green-100 text-green-800 hover:bg-green-200 border-green-200";
            displayLabel = status === 'active' ? 'Aktiv' : 'Genehmigt';
            break;
        case 'inactive':
            colorClass = "bg-gray-100 text-gray-800 hover:bg-gray-200 border-gray-200";
            displayLabel = 'Inaktiv';
            break;
        case 'suspended':
        case 'rejected':
            colorClass = "bg-red-100 text-red-800 hover:bg-red-200 border-red-200";
            displayLabel = status === 'suspended' ? 'Gesperrt' : 'Abgelehnt';
            break;
        case 'pending':
            colorClass = "bg-yellow-100 text-yellow-800 hover:bg-yellow-200 border-yellow-200";
            displayLabel = 'Ausstehend';
            break;
    }

    return (
        <Badge variant="outline" className={`${colorClass} font-medium`}>
            {displayLabel}
        </Badge>
    );
}
