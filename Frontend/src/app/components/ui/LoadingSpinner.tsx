import { Loader2 } from "lucide-react";

interface LoadingSpinnerProps {
    message?: string;
}

export function LoadingSpinner({ message = "Lade Daten..." }: LoadingSpinnerProps) {
    return (
        <div className="flex flex-col items-center justify-center py-12 text-muted-foreground w-full">
            <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
            <p className="text-sm font-medium">{message}</p>
        </div>
    );
}
