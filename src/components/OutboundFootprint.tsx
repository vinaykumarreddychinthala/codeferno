import React, { useMemo, useState } from "react";
import DottedMap from "dotted-map";
import { motion, useReducedMotion } from "framer-motion";

type RegionCode = "NA" | "EU" | "APAC";

interface CountryEntry {
  name: string;
  iso3: string;
  region: RegionCode;
  lat: number;
  lng: number;
}

interface RegionEntry {
  code: RegionCode;
  label: string;
}

interface ChannelEntry {
  id: string;
  label: string;
}

/**
 * Single data configuration for channels, vertical, regions, and 8 target countries.
 * Swap any country name, ISO-3 code, region, or coordinates below to update the map & mobile list.
 */
const OUTBOUND_DATA: {
  eyebrow: string;
  headline: string;
  vertical: string;
  outcome: string;
  channels: ChannelEntry[];
  regions: RegionEntry[];
  countries: CountryEntry[];
} = {
  eyebrow: "Outbound Reach & Channels",
  headline: "Trusted by B2B businesses across 11 countries",
  vertical: "B2B Businesses",
  outcome: "Booked Appointments",
  channels: [
    { id: "email", label: "Emails" },
    { id: "linkedin", label: "LinkedIn" },
    { id: "social", label: "Social Media" },
  ],
  regions: [
    { code: "NA", label: "North America" },
    { code: "EU", label: "Europe" },
    { code: "APAC", label: "Asia-Pacific" },
  ],
  countries: [
    { name: "USA", iso3: "USA", region: "NA", lat: 39.8283, lng: -98.5795 },
    { name: "Canada", iso3: "CAN", region: "NA", lat: 56.1304, lng: -106.3468 },
    { name: "United Kingdom", iso3: "GBR", region: "EU", lat: 55.8, lng: -3.5 },
    { name: "Netherlands", iso3: "NLD", region: "EU", lat: 52.1326, lng: 5.2913 },
    { name: "France", iso3: "FRA", region: "EU", lat: 46.2276, lng: 2.2137 },
    { name: "India", iso3: "IND", region: "APAC", lat: 20.5937, lng: 78.9629 },
    { name: "Mauritius", iso3: "MUS", region: "APAC", lat: -20.3484, lng: 57.5522 },
    { name: "Brunei", iso3: "BRN", region: "APAC", lat: 4.5353, lng: 114.7277 },
    { name: "Philippines", iso3: "PHL", region: "APAC", lat: 12.8797, lng: 121.774 },
    { name: "Malaysia", iso3: "MYS", region: "APAC", lat: 4.2105, lng: 101.9758 },
    { name: "Australia", iso3: "AUS", region: "APAC", lat: -25.2744, lng: 133.7751 },
  ],
};

const WORLD_REGION = {
  lat: { min: -55, max: 71 },
  lng: { min: -170, max: 175 },
};

const OutboundFootprint: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredRegion, setHoveredRegion] = useState<RegionCode | null>(null);
  const [lockedRegion, setLockedRegion] = useState<RegionCode | null>(null);
  const [activeCountry, setActiveCountry] = useState<string | null>(null);

  const selectedRegion = hoveredRegion ?? lockedRegion;

  const mapData = useMemo(() => {
    const worldMap = new DottedMap({
      height: 50,
      grid: "diagonal",
      region: WORLD_REGION,
    });

    const basePoints = worldMap.getPoints();
    const dotRegionLookup = new Map<string, RegionCode>();

    OUTBOUND_DATA.countries.forEach((country) => {
      try {
        const countryMap = new DottedMap({
          height: 50,
          grid: "diagonal",
          region: WORLD_REGION,
          countries: [country.iso3],
        });
        countryMap.getPoints().forEach((pt) => {
          dotRegionLookup.set(`${pt.x.toFixed(2)}:${pt.y.toFixed(2)}`, country.region);
        });
      } catch {
        // Small island nations (e.g. Mauritius) may not exist in simplified GeoJSON; pin still renders accurately
      }
    });

    const countryMarkers = OUTBOUND_DATA.countries.map((country) => {
      const pin = worldMap.getPin({ lat: country.lat, lng: country.lng });
      const xPct = pin ? (pin.x / worldMap.image.width) * 100 : 50;
      const yPct = pin ? (pin.y / worldMap.image.height) * 100 : 50;
      return {
        ...country,
        xPct,
        yPct,
      };
    });

    return {
      width: worldMap.image.width,
      height: worldMap.image.height,
      basePoints,
      dotRegionLookup,
      countryMarkers,
    };
  }, []);

  const handleRegionTap = (code: RegionCode) => {
    setLockedRegion((prev) => (prev === code ? null : code));
  };

  // Flow diagram geometry (compact 260 x 236 viewBox)
  const channelNodes = [
    { ...OUTBOUND_DATA.channels[0], cx: 44, path: "M 44 40 C 44 74, 130 66, 130 98" },
    { ...OUTBOUND_DATA.channels[1], cx: 130, path: "M 130 40 L 130 98" },
    { ...OUTBOUND_DATA.channels[2], cx: 216, path: "M 216 40 C 216 74, 130 66, 130 98" },
  ];

  return (
    <motion.section
      aria-label={OUTBOUND_DATA.eyebrow}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-3xl border border-[#E4E0D8] dark:border-white/10 bg-white/85 dark:bg-[#11151E]/90 p-5 sm:p-6 shadow-[0_18px_48px_-16px_rgba(17,19,23,0.10)] dark:shadow-[0_18px_48px_-16px_rgba(0,0,0,0.55)]"
    >
      {/* Centered Eyebrow & Headline */}
      <div className="text-center max-w-lg mx-auto mb-5 space-y-1.5">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400 font-semibold">
          {OUTBOUND_DATA.eyebrow}
        </p>
        <h2 className="text-base sm:text-lg font-bold tracking-tight text-[#111317] dark:text-white leading-snug">
          {OUTBOUND_DATA.headline}
        </h2>
      </div>

      {/* Desktop 40% / 60% Split — Mobile Stacked Vertically */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* Left (~40%): Inline SVG Flow Diagram */}
        <div className="md:col-span-5 flex flex-col items-center justify-center rounded-2xl border border-[#E4E0D8]/80 dark:border-white/10 bg-[#F6F4EF]/75 dark:bg-[#0D1017]/80 p-3">
          <svg
            viewBox="0 0 260 226"
            className="w-full max-w-[260px] h-auto"
            role="img"
            aria-label="Outbound flow from Emails, LinkedIn, and Social Media into B2B Businesses, resulting in Booked Appointments"
          >
            {/* Connector Curves: Channels -> Vertical */}
            {channelNodes.map((node, index) => (
              <g key={node.id}>
                <path
                  id={`flow-path-${node.id}`}
                  d={node.path}
                  fill="none"
                  className="stroke-[#D4CFC4] dark:stroke-white/15"
                  strokeWidth="1.5"
                />
                {!prefersReducedMotion && (
                  <circle r="2.6" className="fill-blue-600 dark:fill-blue-400">
                    <animateMotion
                      dur="2.4s"
                      begin={`${index * 0.45}s`}
                      repeatCount="indefinite"
                      path={node.path}
                    />
                  </circle>
                )}
              </g>
            ))}

            {/* Connector Line: Vertical -> Booked Appointments */}
            <path
              id="flow-path-outcome"
              d="M 130 134 L 130 176"
              fill="none"
              className="stroke-blue-600/45 dark:stroke-blue-400/50"
              strokeWidth="1.75"
            />
            {!prefersReducedMotion && (
              <circle r="3" className="fill-blue-600 dark:fill-blue-400">
                <animateMotion
                  dur="1.5s"
                  repeatCount="indefinite"
                  path="M 130 134 L 130 176"
                />
              </circle>
            )}

            {/* Channel Nodes */}
            {channelNodes.map((node) => (
              <g key={node.id}>
                <rect
                  x={node.cx - 38}
                  y="10"
                  width="76"
                  height="30"
                  rx="8"
                  className="fill-white dark:fill-[#161B26] stroke-[#D8D3C8] dark:stroke-white/15"
                  strokeWidth="1"
                />
                <text
                  x={node.cx}
                  y="29"
                  textAnchor="middle"
                  className="fill-[#111317] dark:fill-slate-100 text-[10.5px] font-semibold"
                >
                  {node.label}
                </text>
              </g>
            ))}

            {/* Target Vertical Node */}
            <g>
              <rect
                x="28"
                y="98"
                width="204"
                height="36"
                rx="10"
                className="fill-white dark:fill-[#161B26] stroke-blue-600/60 dark:stroke-blue-400/60"
                strokeWidth="1.25"
              />
              <text
                x="130"
                y="120"
                textAnchor="middle"
                className="fill-[#111317] dark:fill-white text-[11.5px] font-bold"
              >
                {OUTBOUND_DATA.vertical}
              </text>
            </g>

            {/* Booked Appointments Node */}
            <g>
              <rect
                x="38"
                y="176"
                width="184"
                height="36"
                rx="10"
                className="fill-blue-600 dark:fill-blue-500"
              />
              <text
                x="130"
                y="198"
                textAnchor="middle"
                className="fill-white text-[11.5px] font-bold"
              >
                {OUTBOUND_DATA.outcome}
              </text>
            </g>
          </svg>
        </div>

        {/* Right (~60%): Dotted World Map with 8 Highlighted Countries */}
        <div className="md:col-span-7 flex flex-col">
          <div
            className="relative w-full rounded-2xl border border-[#E4E0D8]/80 dark:border-white/10 bg-[#F6F4EF]/55 dark:bg-[#0D1017]/80 p-3 sm:p-4 overflow-hidden"
            onMouseLeave={() => setActiveCountry(null)}
          >
            <svg
              viewBox={`0 0 ${mapData.width} ${mapData.height}`}
              className="w-full h-auto block"
              role="img"
              aria-labelledby="footprint-map-title footprint-map-desc"
            >
              <title id="footprint-map-title">
                CodeFerno Active Countries Map
              </title>
              <desc id="footprint-map-desc">
                Dotted world map highlighting 11 active countries across North America (USA,
                Canada), Europe (United Kingdom, Netherlands, France), and Asia-Pacific (India,
                Mauritius, Brunei, Philippines, Malaysia, Australia).
              </desc>

              {mapData.basePoints.map((pt, i) => {
                const key = `${pt.x.toFixed(2)}:${pt.y.toFixed(2)}`;
                const dotRegion = mapData.dotRegionLookup.get(key);
                const isTargetCountryDot = Boolean(dotRegion);
                const isHighlighted =
                  isTargetCountryDot && (!selectedRegion || selectedRegion === dotRegion);
                const isDimmed =
                  isTargetCountryDot && selectedRegion !== null && selectedRegion !== dotRegion;

                return (
                  <circle
                    key={i}
                    cx={pt.x}
                    cy={pt.y}
                    r={isHighlighted ? 0.36 : 0.25}
                    className={
                      isHighlighted
                        ? "fill-blue-600 dark:fill-blue-400 transition-opacity duration-200"
                        : isDimmed
                        ? "fill-[#C9C3B8] dark:fill-white/15 opacity-45 transition-opacity duration-200"
                        : "fill-[#CFCAC0] dark:fill-white/15"
                    }
                  />
                );
              })}
            </svg>

            {/* Accessible Interactive Country Markers */}
            {mapData.countryMarkers.map((marker) => {
              const isRegionMatch =
                !selectedRegion || selectedRegion === marker.region;
              const isOpen = activeCountry === marker.name;
              // Flip tooltip downward if marker is near top edge
              const tooltipBelow = marker.yPct < 24;

              return (
                <div
                  key={marker.iso3}
                  style={{ left: `${marker.xPct}%`, top: `${marker.yPct}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                    isOpen ? "z-30" : "z-10"
                  }`}
                >
                  <button
                    type="button"
                    aria-label={`${marker.name} (${marker.region})`}
                    aria-expanded={isOpen}
                    onMouseEnter={() => setActiveCountry(marker.name)}
                    onMouseLeave={() => setActiveCountry((prev) => (prev === marker.name ? null : prev))}
                    onFocus={() => setActiveCountry(marker.name)}
                    onBlur={() => setActiveCountry((prev) => (prev === marker.name ? null : prev))}
                    onClick={() =>
                      setActiveCountry((prev) => (prev === marker.name ? null : marker.name))
                    }
                    className={`relative flex items-center justify-center w-4 h-4 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 transition-opacity duration-200 ${
                      isRegionMatch ? "opacity-100" : "opacity-25"
                    }`}
                  >
                    {/* Pulsing ring (disabled when prefers-reduced-motion) */}
                    {isRegionMatch && !prefersReducedMotion && (
                      <span
                        aria-hidden="true"
                        className="absolute inline-flex h-4 w-4 rounded-full bg-blue-500/40 animate-ping"
                      />
                    )}
                    <span
                      aria-hidden="true"
                      className={`relative inline-flex h-2.5 w-2.5 rounded-full border border-white dark:border-[#0D1017] shadow-sm transition-transform ${
                        isOpen ? "scale-125 bg-blue-700 dark:bg-blue-300" : "bg-blue-600 dark:bg-blue-400"
                      }`}
                    />
                  </button>

                  {/* Country Name Tooltip */}
                  {isOpen && (
                    <div
                      role="tooltip"
                      className={`pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg px-2.5 py-1 text-[11px] font-semibold bg-[#111317] text-white dark:bg-white dark:text-[#111317] shadow-md z-20 ${
                        tooltipBelow ? "top-full mt-1" : "bottom-full mb-1"
                      }`}
                    >
                      {marker.name}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Mobile Country List */}
          <ul
            aria-label="Active countries"
            className="mt-3 flex md:hidden flex-wrap justify-center gap-1.5"
          >
            {OUTBOUND_DATA.countries.map((country) => {
              const dimmed = selectedRegion !== null && selectedRegion !== country.region;
              return (
                <li
                  key={country.iso3}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-opacity ${
                    dimmed
                      ? "opacity-40 bg-[#F6F4EF] dark:bg-white/5 border-[#E4E0D8] dark:border-white/10 text-[#5A606D] dark:text-slate-400"
                      : "bg-[#F6F4EF] dark:bg-white/5 border-[#E4E0D8] dark:border-white/10 text-[#111317] dark:text-slate-200"
                  }`}
                >
                  {country.name}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Bottom Region Filter Chips */}
      <div
        className="mt-5 pt-4 border-t border-[#E4E0D8]/80 dark:border-white/10 flex flex-wrap items-center justify-center gap-2"
        role="group"
        aria-label="Filter countries by region"
      >
        {OUTBOUND_DATA.regions.map((region) => {
          const isActive = selectedRegion === region.code;
          return (
            <button
              key={region.code}
              type="button"
              aria-pressed={lockedRegion === region.code}
              onMouseEnter={() => setHoveredRegion(region.code)}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => handleRegionTap(region.code)}
              className={`px-3.5 py-1.5 rounded-full font-mono text-xs font-semibold border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                isActive
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-[#F6F4EF] dark:bg-white/5 text-[#111317] dark:text-slate-200 border-[#E4E0D8] dark:border-white/10 hover:border-blue-600/50"
              }`}
            >
              {region.label}
            </button>
          );
        })}
      </div>
    </motion.section>
  );
};

export default OutboundFootprint;
