import { DroneConfig } from "@/pages/Index";
import { Loader2, Plane, MapPin, Lightbulb, Tag } from "lucide-react";

interface DroneInfoTabProps {
  config: DroneConfig | null;
  isLoading: boolean;
  error: string | null;
}

export default function DroneInfoTab({
  config,
  isLoading,
  error,
}: DroneInfoTabProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-12 h-12 text-purple-400 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gradient-card rounded-2xl p-8 border-2 border-destructive/50 shadow-glow">
        <p className="text-destructive text-center text-lg">⚠️ {error}</p>
      </div>
    );
  }

  if (!config) {
    return (
      <div className="bg-gradient-card rounded-2xl p-8 border border-border shadow-glow">
        <p className="text-muted-foreground text-center">
          No drone data available
        </p>
      </div>
    );
  }

  const infoCards = [
    { label: "Drone ID", value: config.drone_id, icon: Tag },
    { label: "Drone Name", value: config.drone_name, icon: Plane },
    { label: "Light Status", value: config.light, icon: Lightbulb },
    { label: "Country", value: config.country, icon: MapPin },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {infoCards.map((card, index) => (
        <div
          key={card.label}
          className="group bg-gradient-card rounded-2xl p-6 border-2 border-border hover:border-accent transition-all duration-300 hover:shadow-gold hover:-translate-y-1"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-primary/20 border border-accent/30 group-hover:shadow-gold transition-all duration-300">
              <card.icon className="w-6 h-6 text-accent" />
            </div>
            <div className="flex-1">
              <p className="text-muted-foreground text-sm mb-1">{card.label}</p>
              <p className="text-2xl font-bold text-foreground group-hover:text-purple-300 transition-colors">
                {card.value}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
