"use client";

import { useEffect, useRef, useState } from "react";
import {
  Map,
  MapArc,
  MapMarker,
  MapPopup,
  MarkerContent,
  MarkerLabel,
  type MapArcDatum,
  type MapRef,
} from "@/components/ui/map";

interface JourneyArc extends MapArcDatum {
  origin: string;
  destination: string;
}

const journeyData: JourneyArc[] = [
  {
    id: "chandigarh-to-auckland",
    origin: "Chandigarh",
    destination: "Auckland",
    from: [76.7794, 30.7333],
    to: [174.7633, -36.8485],
  }
];

interface SelectedArc {
  arc: JourneyArc;
  lngLat: { longitude: number; latitude: number };
}

// Follow the site's own theme toggle (<html data-theme>), not the OS setting
function useSiteTheme(): "light" | "dark" {
  const read = () =>
    typeof document !== "undefined" &&
    document.documentElement.getAttribute("data-theme") === "light"
      ? "light"
      : "dark";
  const [theme, setTheme] = useState<"light" | "dark">(read);
  useEffect(() => {
    setTheme(read());
    const mo = new MutationObserver(() => setTheme(read()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);
  return theme;
}

export function HomeMap() {
  const [selected, setSelected] = useState<SelectedArc | null>(null);
  const theme = useSiteTheme();
  const arcColor = theme === "light" ? "#4d7a00" : "#c6f24e";
  const mapRef = useRef<MapRef>(null);

  // Slowly sway the globe between India and New Zealand so both stay in view
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const map = mapRef.current;
      if (!map || document.hidden) return;
      const t = (now - t0) / 1000;
      map.jumpTo({ center: [125 + Math.sin(t * 0.25) * 22, -2 + Math.sin(t * 0.18) * 5] });
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="relative w-full h-full">
      <Map
        theme={theme}
        ref={mapRef}
        projection={{ type: "globe" }}
        viewport={{ center: [125, -2], zoom: 0.85 }}
        className="w-full h-full"
        interactive={false}
      >
        <MapArc<JourneyArc>
          data={journeyData}
          curvature={0.5}
          paint={{
            "line-color": arcColor,
            "line-width": 2,
            "line-opacity": 0.85,
            "line-dasharray": [2, 1.5],
          }}
          hoverPaint={{
            "line-width": 4,
            "line-opacity": 1,
            "line-color": arcColor,
          }}
          onHover={(event) =>
            setSelected(
              event
                ? {
                    arc: event.arc,
                    lngLat: {
                      longitude: event.longitude,
                      latitude: event.latitude,
                    },
                  }
                : null,
            )
          }
        />

        <MapMarker longitude={76.7794} latitude={30.7333}>
          <MarkerContent>
            <div className="bg-accent shadow-[0_0_8px_var(--accent)] rounded-full size-2" />
            <MarkerLabel position="top" className="font-mono text-[10px] text-accent/80 tracking-tighter">
              Chandigarh
            </MarkerLabel>
          </MarkerContent>
        </MapMarker>

        <MapMarker longitude={174.7633} latitude={-36.8485}>
          <MarkerContent>
            <div className="bg-accent shadow-[0_0_8px_var(--accent)] rounded-full size-2" />
            {/* Auckland sits on the map's east edge, so its label goes to the left of the dot */}
            <MarkerLabel
              position="top"
              className="top-1/2 right-full bottom-auto left-auto mr-2 mb-0 font-mono text-[10px] text-accent/80 tracking-tighter translate-x-0 -translate-y-1/2"
            >
              Auckland
            </MarkerLabel>
          </MarkerContent>
        </MapMarker>

        {selected && (
          <MapPopup
            longitude={selected.lngLat.longitude}
            latitude={selected.lngLat.latitude}
            offset={12}
            closeOnClick={false}
            className="bg-background/95 backdrop-blur-sm p-0 border-accent/20"
          >
            <div className="flex items-center gap-2 px-2.5 py-1.5 font-mono text-[10px] tracking-tight">
              <span className="bg-accent rounded-full size-1.5 animate-pulse" />
              <span className="font-bold text-foreground">
                {selected.arc.origin}
              </span>
              <span className="text-accent">→</span>
              <span className="font-bold text-foreground">
                {selected.arc.destination}
              </span>
            </div>
          </MapPopup>
        )}
      </Map>
    </div>
  );
}
