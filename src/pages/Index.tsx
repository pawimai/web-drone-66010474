import DroneInfoTab from "@/components/DroneInfoTab";
import LogHistoryTab from "@/components/LogHistoryTab";
import TemperatureLogTab from "@/components/TemperatureLogTab";
import { useState } from "react";
import { useGetConfig } from "@/api/operators/config.operater";

export interface DroneConfig {
  drone_id: number;
  drone_name: string;
  light: string;
  country: string;
}

const tabs = [
  { id: "info", label: "ข้อมูลโดรน" },
  { id: "log", label: "บันทึกอุณหภูมิ" },
  { id: "history", label: "ประวัติ Logs" },
];

const Index = () => {
  const [activeTab, setActiveTab] = useState("info");
  const droneId = import.meta.env.VITE_DRONE_ID ?? "";

  const { data: droneData, isLoading, isError, error } = useGetConfig({ droneId });
  const droneConfig = (droneData ?? null) as DroneConfig | null;
  const errorMsg = isError ? (error?.message || "Failed to load config") : null;

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900/20 via-black to-purple-950/30 pointer-events-none" />
      <div className="fixed top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none animate-glow" />
      <div className="fixed bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none animate-glow" />

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-purple-300 to-blue-400 bg-clip-text text-transparent m-2 flex items-center">
            <img src="/favicon.png" alt="Drone icon" className="w-10 h-10 rounded mr-2" />
            Drone Monitoring {import.meta.env.VITE_DRONE_ID ?? "Please Config Enviroment"}
          </h1>
          <p className="text-muted-foreground">Advanced temperature tracking and analytics</p>
        </div>

        {/* Tabs Bar*/}
        <div className="bg-gradient-card rounded-2xl p-1 mb-6 shadow-glow border border-border animate-fade-in">
          <div className="relative flex gap-2 p-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  relative flex-1 px-6 py-3 rounded-xl font-medium transition-all duration-300
                  ${
                    activeTab === tab.id
                      ? "bg-gradient-primary text-white shadow-gold border-2 border-accent"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                  }
                `}
              >
                {activeTab === tab.id && (
                  <div className="absolute inset-0 rounded-xl bg-accent/10 animate-pulse" />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="animate-fade-in">
          {activeTab === "info" && (
            <DroneInfoTab config={droneConfig} isLoading={isLoading} error={errorMsg} />
          )}
          {activeTab === "log" && (
            <TemperatureLogTab config={droneConfig} isLoading={isLoading} />
          )}
          {activeTab === "history" && <LogHistoryTab />}
        </div>
      </div>
    </div>
  );
};

export default Index;
