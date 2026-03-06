import { Calendar, Clock, User, MapPin } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

export interface TrainingSession {
  id: string;
  title: string;
  instructor: string;
  instructorId: string;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  level: string;
  maxParticipants: number;
  currentParticipants: number;
  description: string;
  type: string;
  status?: "pending" | "approved" | "rejected";
  isJoined?: boolean;
}

interface TrainingSessionCardProps {
  session: TrainingSession;
  onJoin?: (id: string) => void;
  onCancel?: (id: string) => void;
}

export function TrainingSessionCard({ session, onJoin, onCancel }: TrainingSessionCardProps) {
  const isFull = session.currentParticipants >= session.maxParticipants;

  const levelColor: Record<string, string> = {
    "Anfänger": "bg-green-600 text-white hover:bg-green-700",
    "Fortgeschritten": "bg-amber-600 text-white hover:bg-amber-700",
    "Meister": "bg-red-800 text-white hover:bg-red-900",
    "Alle Klassen": "bg-blue-600 text-white hover:bg-blue-700",
    "Alle": "bg-blue-600 text-white hover:bg-blue-700",
  };

  const typeColor: Record<string, string> = {
    "Technik": "border-blue-600",
    "Sparring": "border-red-600",
    "Poomsae": "border-purple-600",
    "Kondition": "border-orange-600",
    "Turnier": "border-yellow-500",
    "training": "border-blue-600",
    "ausflug": "border-green-600",
    "versammlung": "border-gray-500",
    "turnier": "border-yellow-500"
  };

  return (
    <Card className={`border-2 ${typeColor[session.type] || "border-gray-600"} hover:shadow-lg transition-shadow`}>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="mb-2">{session.title}</CardTitle>
            <CardDescription>{session.description}</CardDescription>
          </div>
          <Badge className={levelColor[session.level] || "bg-gray-600 text-white hover:bg-gray-700"}>{session.level}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4" />
            <span>{session.instructor}</span>
          </div>

          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{session.date}</span>
          </div>

          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>{session.startTime} - {session.endTime}</span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>{session.location}</span>
          </div>

          <div className="pt-2 border-t border-border">
            <div className="flex justify-between items-center">
              <span className="text-sm">
                {session.currentParticipants} / {session.maxParticipants} Teilnehmer
              </span>
              <Badge variant="outline" className="border-white/20 text-foreground">
                {session.type}
              </Badge>
            </div>
          </div>

          {onJoin && (
            <button
              onClick={() => onJoin(session.id)}
              disabled={isFull && !session.isJoined}
              className={`w-full mt-4 px-4 py-2 rounded-md transition-colors ${session.isJoined
                ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
                : isFull
                  ? "bg-muted text-muted-foreground cursor-not-allowed"
                  : "bg-primary text-primary-foreground hover:bg-primary/90"
                }`}
            >
              {session.isJoined ? "Abmelden" : isFull ? "Ausgebucht" : "Anmelden"}
            </button>
          )}

          {onCancel && (
            <button
              onClick={() => onCancel(session.id)}
              className="w-full mt-2 px-4 py-2 rounded-md transition-colors border border-destructive text-destructive hover:bg-destructive/10"
            >
              Training absagen
            </button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
