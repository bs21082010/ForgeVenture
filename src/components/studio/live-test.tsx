"use client";

import { QRCodeSVG } from "qrcode.react";
import { SmartphoneIcon } from "@/components/ui/icons";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

interface LiveTestProps {
  appName: string;
  slug: string;
}

export function LiveTest({ appName, slug }: LiveTestProps) {
  const expoGoUrl = "https://expo.dev/client";
  const projectDir = slug;

  const commands = [
    `cd ${projectDir}`,
    "npx expo start",
    "Scan QR code in terminal with Expo Go app",
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <SmartphoneIcon size={18} className="text-green-400" />
          <CardTitle className="text-sm">Test on Your Phone</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid sm:grid-cols-[auto_1fr] gap-6 items-start">
          <div className="flex flex-col items-center gap-2">
            <div className="bg-white p-2 rounded-xl">
              <QRCodeSVG value={expoGoUrl} size={120} level="M" />
            </div>
            <a
              href={expoGoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] text-blue-400 hover:text-blue-300 underline"
            >
              expo.dev/client
            </a>
            <span className="text-[9px] text-gray-500 text-center max-w-[120px] leading-tight">
              Scan to install Expo Go
            </span>
          </div>
          <div className="space-y-2 min-w-0">
            <p className="text-xs text-gray-400">
              Test <span className="text-gray-200 font-medium">{appName}</span> on your physical device:
            </p>
            <div className="space-y-1.5">
              {commands.map((cmd, i) => (
                <div key={i} className="flex items-start gap-2 text-xs">
                  <span className="text-green-500 font-mono mt-0.5 shrink-0">$</span>
                  <code className="bg-black/40 text-green-400 px-2 py-0.5 rounded font-mono text-[11px] break-all">{cmd}</code>
                </div>
              ))}
            </div>
            <div className="mt-2 p-2 bg-yellow-900/20 border border-yellow-800/30 rounded-lg">
              <p className="text-[10px] text-yellow-400 leading-relaxed">
                ⓘ Make sure your phone and computer are on the same WiFi network.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
