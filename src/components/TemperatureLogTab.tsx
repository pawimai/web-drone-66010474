import { useState } from "react";
import { DroneConfig } from "@/pages/Index";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Thermometer, Send, Loader2, Check } from "lucide-react";
import { useCreateLog } from "@/api/operators/logs.operater";
import { useQueryClient } from "@tanstack/react-query";

interface TemperatureLogTabProps {
  config: DroneConfig | null;
  isLoading: boolean;
}

export default function TemperatureLogTab({
  config,
  isLoading,
}: TemperatureLogTabProps) {
  const [temperature, setTemperature] = useState("");
  const { toast } = useToast();
  const { mutateAsync: createLog, isPending } = useCreateLog();
  const queryClient = useQueryClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!config) {
      toast({
        title: "Error",
        description: "Drone configuration not loaded",
        variant: "destructive",
      });
      return;
    }

    const tempValue = parseFloat(temperature);
    if (isNaN(tempValue)) {
      toast({
        title: "Invalid Input",
        description: "Please enter a valid temperature value",
        variant: "destructive",
      });
      return;
    }

    try {
      await createLog({
        drone_id: config.drone_id,
        drone_name: config.drone_name,
        country: config.country,
        celsius: tempValue,
      });
      toast({
        title: "Success!",
        description: `Temperature ${tempValue}°C logged successfully`,
      });
      queryClient.invalidateQueries({ queryKey: ["getLogs"] });
      setTemperature("");
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to log temperature",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-12 h-12 text-purple-400 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-gradient-card rounded-2xl p-8 border-2 border-border shadow-glow">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-xl bg-primary/20 border border-accent/30 shadow-gold">
            <Thermometer className="w-8 h-8 text-accent" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">
              Temperature Log
            </h2>
            <p className="text-muted-foreground">
              Record current temperature reading
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Temperature (°C)
            </label>
            <Input
              type="number"
              step="0.1"
              value={temperature}
              onChange={(e) => setTemperature(e.target.value)}
              placeholder="Enter temperature..."
              className="bg-input border-border focus:border-accent focus:ring-accent text-foreground text-lg"
              disabled={isPending || !config}
            />
          </div>

          <Button
            type="submit"
            disabled={isPending || !config || !temperature}
            className="w-full bg-gradient-primary hover:shadow-gold hover:-translate-y-0.5 transition-all duration-300 border-2 border-accent/50 text-lg py-6"
          >
            {isPending ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="w-5 h-5 mr-2" />
                Submit Temperature
              </>
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}
