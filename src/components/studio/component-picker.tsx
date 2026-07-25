"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

export interface ComponentOption {
  id: string;
  label: string;
  description: string;
  emoji: string;
}

const COMPONENTS: ComponentOption[] = [
  { id: "auth", label: "Authentication", description: "Login / signup with email & social", emoji: "🔐" },
  { id: "payments", label: "Payments", description: "Stripe in-app purchases & subscriptions", emoji: "💳" },
  { id: "maps", label: "Maps", description: "Location picker, maps, geofencing", emoji: "📍" },
  { id: "camera", label: "Camera", description: "Photo capture, QR scanner, gallery", emoji: "📷" },
  { id: "chat", label: "Chat", description: "Real-time messaging / in-app chat", emoji: "💬" },
  { id: "notifications", label: "Notifications", description: "Push notifications & alerts", emoji: "🔔" },
  { id: "social", label: "Social Sharing", description: "Share to social media platforms", emoji: "📤" },
  { id: "darkmode", label: "Dark Mode", description: "Theme toggle with system detection", emoji: "🌙" },
  { id: "search", label: "Search", description: "Full-text search & filtering", emoji: "🔍" },
  { id: "offline", label: "Offline Mode", description: "Cache data, work without internet", emoji: "📡" },
  { id: "charts", label: "Charts", description: "Bar, line, pie charts & analytics", emoji: "📊" },
  { id: "upload", label: "File Upload", description: "Image, PDF & document uploads", emoji: "📎" },
  { id: "biometrics", label: "Biometrics", description: "Face ID & fingerprint auth", emoji: "👆" },
  { id: "voice", label: "Voice / Speech", description: "Speech-to-text & voice commands", emoji: "🎤" },
  { id: "translation", label: "Translation", description: "Multi-language translation & i18n", emoji: "🌐" },
  { id: "wallet", label: "Wallet Connect", description: "Crypto wallet & blockchain", emoji: "🪙" },
  { id: "qr", label: "QR Code", description: "Generate & scan QR codes", emoji: "📱" },
];

interface ComponentPickerProps {
  selected: string[];
  onChange: (ids: string[]) => void;
}

export function ComponentPicker({ selected, onChange }: ComponentPickerProps) {
  const toggle = (id: string) => {
    if (selected.includes(id)) {
      onChange(selected.filter((s) => s !== id));
    } else {
      onChange([...selected, id]);
    }
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
      {COMPONENTS.map((comp) => {
        const isOn = selected.includes(comp.id);
        return (
          <motion.button
            key={comp.id}
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => toggle(comp.id)}
            className={`relative flex items-start gap-2 p-3 rounded-lg border text-left transition-all ${
              isOn
                ? "border-green-500/50 bg-green-500/10 shadow-[0_0_12px_rgba(34,197,94,0.15)]"
                : "border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20"
            }`}
          >
            <span className="text-lg mt-0.5">{comp.emoji}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-xs font-medium text-gray-200">{comp.label}</span>
                {isOn && <Badge variant="success" className="text-[9px] px-1 py-0">✓</Badge>}
              </div>
              <p className="text-[10px] text-gray-500 mt-0.5 leading-tight">{comp.description}</p>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}

export function componentsToPrompt(selected: string[]): string {
  if (!selected.length) return "";
  const compMap = new Map(COMPONENTS.map((c) => [c.id, c]));
  const labels = selected.map((id) => compMap.get(id)?.label || id);
  return `Include these features: ${labels.join(", ")}. `;
}
