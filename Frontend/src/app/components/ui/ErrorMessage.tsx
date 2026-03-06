import { AlertCircle } from "lucide-react";

interface ErrorMessageProps {
    title?: string;
    message: string;
    onRetry?: () => void;
}

export function ErrorMessage({ title = "Fehler aufgetreten", message, onRetry }: ErrorMessageProps) {
    return (
        <div className="flex flex-col items-center justify-center py-12 text-muted-foreground w-full border border-destructive/20 rounded-lg bg-destructive/5 p-6">
            <AlertCircle className="h-10 w-10 text-destructive mb-4" />
            <h3 className="font-semibold text-foreground text-lg mb-2">{title}</h3>
            <p className="text-sm text-center mb-6 max-w-md">{message}</p>
            {onRetry && (
                <button
                    onClick={onRetry}
                    className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"
                >
                    Erneut versuchen
                </button>
            )}
        </div>
    );
}
