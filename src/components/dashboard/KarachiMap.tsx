"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { KARACHI_AREAS } from "@/data/areas";
import { LOAD_SHEDDING_SCHEDULE } from "@/data/loadShedding";
import { formatTime } from "@/lib/utils";
import Link from "next/link";

const defaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const AREA_COORDS: Record<string, [number, number]> = {
  gulshan: [24.9204, 67.0971],
  johar: [24.9333, 67.1333],
  "north-nazimabad": [24.9333, 67.0333],
  nazimabad: [24.9167, 67.0333],
  dha: [24.8, 67.05],
  clifton: [24.8138, 67.03],
  korangi: [24.8333, 67.1667],
  landhi: [24.85, 67.2],
  malir: [24.8833, 67.2],
  orangi: [24.95, 67.0],
  surjani: [25.0, 67.05],
  "north-karachi": [24.9833, 67.05],
  gadap: [25.05, 67.2],
  baldia: [24.9333, 66.9833],
  saddar: [24.8667, 67.0167],
};

function FitBounds() {
  const map = useMap();
  useEffect(() => {
    const coords = KARACHI_AREAS.map((a) => AREA_COORDS[a.id]).filter(
      Boolean
    ) as [number, number][];
    if (coords.length > 0) {
      map.fitBounds(coords, { padding: [30, 30] });
    }
  }, [map]);
  return null;
}

export default function KarachiMap() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="bg-slate-800/40 backdrop-blur-xl rounded-3xl p-6 border border-slate-700/50">
      <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
        🗺️ Karachi Load-Shedding Map
      </h3>
      <div className="rounded-2xl overflow-hidden border border-slate-700/50">
        <MapContainer
          center={[24.9, 67.1]}
          zoom={11}
          style={{ height: "400px", width: "100%" }}
          scrollWheelZoom={false}
        >
          <FitBounds />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {KARACHI_AREAS.map((area) => {
            const coords = AREA_COORDS[area.id];
            if (!coords) return null;
            const schedule = LOAD_SHEDDING_SCHEDULE.find(
              (s) => s.areaId === area.id
            );

            return (
              <Marker key={area.id} position={coords} icon={defaultIcon}>
                <Popup>
                  <div className="text-slate-900 min-w-[180px]">
                    <p className="font-bold text-base">{area.name}</p>
                    <p className="text-xs text-slate-600 mb-2">
                      Group {area.group}
                    </p>
                    {schedule ? (
                      <div className="space-y-1">
                        <p className="text-xs font-semibold">Aaj ke Outages:</p>
                        {schedule.slots.map((slot, i) => (
                          <p key={i} className="text-xs">
                            ⚡ {formatTime(slot.start)} – {formatTime(slot.end)}
                          </p>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs">Schedule nahi mila</p>
                    )}
                    <Link
                      href="/load-shedding"
                      className="block mt-2 text-xs font-bold text-blue-600 hover:underline"
                    >
                      Reminder Set Karo →
                    </Link>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>
      <p className="text-xs text-slate-400 mt-3">
        💡 Map par area par click karo schedule dekhne ke liye.
      </p>
    </div>
  );
}