import { Badge } from "./badge";
import { Shield, User, GraduationCap } from "lucide-react";

interface RoleBadgeProps {
    role: 'admin' | 'trainer' | 'mitglied' | string;
}

export function RoleBadge({ role }: RoleBadgeProps) {
    let colorClass = "bg-slate-100 text-slate-800 hover:bg-slate-200 border-slate-200";
    let displayLabel = "Unbekannt";
    let Icon = User;

    switch (role.toLowerCase()) {
        case 'admin':
            colorClass = "bg-indigo-100 text-indigo-800 hover:bg-indigo-200 border-indigo-200";
            displayLabel = 'Admin';
            Icon = Shield;
            break;
        case 'trainer':
            colorClass = "bg-orange-100 text-orange-800 hover:bg-orange-200 border-orange-200";
            displayLabel = 'Trainer';
            Icon = GraduationCap;
            break;
        case 'mitglied':
            colorClass = "bg-blue-100 text-blue-800 hover:bg-blue-200 border-blue-200";
            displayLabel = 'Mitglied';
            Icon = User;
            break;
    }

    return (
        <Badge variant="outline" className={`${colorClass} font-medium inline-flex items-center gap-1 min-w-max`}>
            <Icon className="w-3 h-3" />
            <span>{displayLabel}</span>
        </Badge>
    );
}
