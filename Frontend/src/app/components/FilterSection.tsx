import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Input } from "./ui/input";
import { Search } from "lucide-react";

interface FilterSectionProps {
  onLevelChange?: (level: string) => void;
  onTypeChange?: (type: string) => void;
  onSearchChange?: (search: string) => void;
}

export function FilterSection({ onLevelChange, onTypeChange, onSearchChange }: FilterSectionProps) {
  return (
    <div className="bg-card rounded-lg p-6 border border-border shadow-sm">
      <h3 className="mb-4">Filter & Suche</h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Suche nach Training..."
            className="pl-10 bg-input-background"
            onChange={(e) => onSearchChange?.(e.target.value)}
          />
        </div>

        <Select onValueChange={onLevelChange}>
          <SelectTrigger className="bg-input-background">
            <SelectValue placeholder="Alle Levels" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Alle Levels</SelectItem>
            <SelectItem value="Anfänger">Anfänger</SelectItem>
            <SelectItem value="Fortgeschritten">Fortgeschritten</SelectItem>
            <SelectItem value="Meister">Meister</SelectItem>
          </SelectContent>
        </Select>

        <Select onValueChange={onTypeChange}>
          <SelectTrigger className="bg-input-background">
            <SelectValue placeholder="Alle Typen" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Alle Typen</SelectItem>
            <SelectItem value="training">Training</SelectItem>
            <SelectItem value="turnier">Turnier</SelectItem>
            <SelectItem value="ausflug">Ausflug</SelectItem>
            <SelectItem value="versammlung">Versammlung</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
