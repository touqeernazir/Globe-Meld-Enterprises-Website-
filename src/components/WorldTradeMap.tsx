import { useState } from 'react';
import { COMPANY } from '../catalog/company';

interface RegionCoords {
  id: string;
  label: string;
  x: number;
  y: number;
}

const REGION_NODES: RegionCoords[] = [
  { id: 'north-america', label: 'North America', x: 185, y: 145 },
  { id: 'europe', label: 'Europe', x: 465, y: 120 },
  { id: 'middle-east', label: 'Middle East', x: 545, y: 190 },
  { id: 'africa', label: 'Africa', x: 475, y: 255 },
  { id: 'asia', label: 'Asia-Pacific', x: 735, y: 205 },
];

const PAKISTAN_NODE = { x: 618, y: 178 };

export function WorldTradeMap() {
  const [activeRegion, setActiveRegion] = useState<string>('middle-east');
  const selected = COMPANY.targetRegions.find((r) => r.id === activeRegion) || COMPANY.targetRegions[0];

  return (
    <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
      {/* Map Canvas */}
      <div className="lg:col-span-8 border border-[#E3E7EC] bg-[#F5F7F9] p-4 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#5A6572]">
          <span className="font-medium text-[#102B46]">Sourcing Base: Pakistan (Rahim Yar Khan, Punjab)</span>
          <span>Target International Markets</span>
        </div>

        <svg
          viewBox="0 0 920 400"
          className="h-auto w-full"
          role="img"
          aria-label="World map highlighting Pakistan as Globe Meld Enterprises sourcing base with target trade routes to Asia, Middle East, Africa, Europe, and North America"
        >
          {/* Subtle latitude / longitude grid */}
          {[80, 160, 240, 320].map((y) => (
            <line key={`h-${y}`} x1="0" y1={y} x2="920" y2={y} stroke="#DDE3EA" strokeWidth="0.7" />
          ))}
          {[150, 300, 450, 600, 750].map((x) => (
            <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="400" stroke="#DDE3EA" strokeWidth="0.7" />
          ))}

          {/* Simplified clean geometric continent silhouettes */}
          <g fill="#D5DEE7" stroke="#F5F7F9" strokeWidth="1.2">
            {/* North America */}
            <path d="M90 78 L215 62 L278 96 L264 148 L228 168 L206 212 L176 218 L156 196 L122 178 L98 140 Z" />
            {/* South America */}
            <path d="M214 226 L268 232 L292 272 L274 338 L244 374 L228 340 L220 282 Z" />
            {/* Greenland */}
            <path d="M312 40 L372 34 L388 68 L344 82 Z" />
            {/* Europe */}
            <path d="M412 84 L488 70 L534 92 L528 134 L486 146 L444 148 L416 126 Z" />
            {/* Africa */}
            <path d="M412 162 L494 156 L536 184 L554 228 L526 300 L492 346 L462 326 L444 260 L404 232 L396 192 Z" />
            {/* Asia (with highlight cutout feel) */}
            <path d="M524 90 L690 72 L818 106 L828 162 L772 204 L728 242 L680 228 L646 216 L594 218 L544 198 L522 146 Z" />
            {/* Japan / SE Asia islands */}
            <path d="M776 226 L802 222 L808 242 L780 246 Z" />
            {/* Australia */}
            <path d="M726 278 L818 274 L838 322 L796 350 L738 336 Z" />
          </g>

          {/* Highlighted Pakistan silhouette */}
          <path
            d="M598 164 L622 154 L636 170 L628 194 L608 198 L594 186 Z"
            fill="#102B46"
            stroke="#C7A45D"
            strokeWidth="1.6"
          />

          {/* Curved Trade Arcs from Pakistan to target regions */}
          {REGION_NODES.map((node) => {
            const isSelected = activeRegion === node.id;
            const midX = (PAKISTAN_NODE.x + node.x) / 2;
            const midY = Math.min(PAKISTAN_NODE.y, node.y) - 48;
            return (
              <path
                key={`arc-${node.id}`}
                d={`M ${PAKISTAN_NODE.x} ${PAKISTAN_NODE.y} Q ${midX} ${midY} ${node.x} ${node.y}`}
                fill="none"
                stroke={isSelected ? '#C7A45D' : '#102B46'}
                strokeOpacity={isSelected ? 0.95 : 0.25}
                strokeWidth={isSelected ? 2 : 1.1}
                strokeDasharray={isSelected ? 'none' : '4 4'}
              />
            );
          })}

          {/* Region Nodes */}
          {REGION_NODES.map((node) => {
            const isSelected = activeRegion === node.id;
            return (
              <g
                key={node.id}
                onClick={() => setActiveRegion(node.id)}
                onMouseEnter={() => setActiveRegion(node.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${node.label} target market`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveRegion(node.id);
                  }
                }}
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isSelected ? 8 : 5}
                  fill={isSelected ? '#C7A45D' : '#102B46'}
                  fillOpacity={isSelected ? 1 : 0.7}
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isSelected ? 14 : 9}
                  fill="none"
                  stroke={isSelected ? '#C7A45D' : 'transparent'}
                  strokeWidth="1.2"
                />
                <text
                  x={node.x}
                  y={node.y + 22}
                  textAnchor="middle"
                  className="fill-[#102B46] text-[11px] font-medium"
                >
                  {node.label}
                </text>
              </g>
            );
          })}

          {/* Pakistan Base Marker */}
          <g>
            <circle cx={PAKISTAN_NODE.x} cy={PAKISTAN_NODE.y} r="13" fill="#C7A45D" fillOpacity="0.24" />
            <circle cx={PAKISTAN_NODE.x} cy={PAKISTAN_NODE.y} r="6" fill="#C7A45D" stroke="#FFFFFF" strokeWidth="1.8" />
            <text
              x={PAKISTAN_NODE.x}
              y={PAKISTAN_NODE.y - 16}
              textAnchor="middle"
              className="fill-[#102B46] text-[12px] font-semibold"
            >
              Pakistan
            </text>
          </g>
        </svg>
      </div>

      {/* Region Detail List */}
      <div className="flex flex-col justify-between border border-[#E3E7EC] bg-white p-6 lg:col-span-4">
        <div>
          <p className="text-[12px] font-medium text-[#C7A45D]">Target Regions</p>
          <h3 className="mt-1.5 font-[Poppins] text-[20px] font-semibold text-[#102B46]">
            {selected.name}
          </h3>
          <p className="mt-3 text-[14.5px] leading-relaxed text-[#5A6572]">
            {selected.description}
          </p>

          <div className="mt-6 divide-y divide-[#E3E7EC] border-t border-[#E3E7EC]">
            {COMPANY.targetRegions.map((region) => (
              <button
                key={region.id}
                type="button"
                onClick={() => setActiveRegion(region.id)}
                className={`flex w-full items-center justify-between py-3 text-left text-[14px] transition-colors ${
                  activeRegion === region.id
                    ? 'font-semibold text-[#102B46]'
                    : 'text-[#5A6572] hover:text-[#102B46]'
                }`}
              >
                <span>{region.name}</span>
                <span
                  aria-hidden="true"
                  className={`h-[1.5px] w-5 transition-colors ${
                    activeRegion === region.id ? 'bg-[#C7A45D]' : 'bg-transparent'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 border-t border-[#E3E7EC] pt-4 text-[12px] leading-relaxed text-[#5A6572]">
          Globe Meld Enterprises operates from Rahim Yar Khan, Pakistan, serving international inquiries via direct sourcing and shipping coordination.
        </p>
      </div>
    </div>
  );
}
