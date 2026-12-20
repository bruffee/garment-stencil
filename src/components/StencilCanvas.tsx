import React, { useRef } from 'react';
import { Download, Printer, Scissors } from 'lucide-react';
import { FIT_EASE_INCHES, FabricType, FitType, GarmentStyle, NeckType } from '../data/garments';

interface StencilCanvasProps {
  garment: GarmentStyle;
  values: Record<string, number>;
  unit: 'in' | 'cm';
  fit: FitType;
  fabric: FabricType;
  neck: NeckType;
}

export const StencilCanvas: React.FC<StencilCanvasProps> = ({
  garment,
  values,
  unit,
  fit,
  fabric,
  neck
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);

  const scale = 12; // pixels per inch on drafting grid
  const chest = values.chest || 36;
  const shoulder = values.shoulder || 16;
  const length = values.length || 26;
  const hip = values.hip || chest;
  const neckCirc = values.neck || 14.5;

  const ease = fabric === 'Knits' ? FIT_EASE_INCHES[fit] * 0.5 : FIT_EASE_INCHES[fit];
  const quarterChest = (chest + ease) / 4;
  const quarterHip = (hip + ease) / 4;
  const halfShoulder = shoulder / 2;
  const sa = garment.seamAllowanceIn;

  const wTop = halfShoulder * scale;
  const wMid = quarterChest * scale;
  const wBot = (garment.id.includes('kurti') ? quarterHip * 1.18 : quarterHip) * scale;
  const hTotal = length * scale;
  const armholeDepth = (chest / 6 + 1.5) * scale;
  const neckWidth = (neckCirc / 6) * scale * (neck === 'Boat Neck' ? 1.45 : 1);
  const neckDrop =
    neck === 'V-Neck'
      ? 6.5 * scale
      : neck === 'Scoop Neck'
      ? 5.0 * scale
      : neck === 'Boat Neck'
      ? 2.2 * scale
      : 3.0 * scale;

  const ox = 70;
  const oy = 60;

  const buildPath = () => {
    const neckCurve =
      neck === 'V-Neck'
        ? `L ${ox} ${oy + neckDrop}`
        : `Q ${ox + neckWidth * 0.45} ${oy + neckDrop}, ${ox} ${oy + neckDrop}`;

    return [
      `M ${ox} ${oy + hTotal}`,
      `L ${ox + wBot} ${oy + hTotal}`,
      `L ${ox + wMid} ${oy + armholeDepth}`,
      `Q ${ox + wTop * 0.92} ${oy + armholeDepth * 0.72}, ${ox + wTop} ${oy + 12}`,
      `L ${ox + neckWidth} ${oy}`,
      neckCurve,
      `Z`
    ].join(' ');
  };

  const fmt = (inches: number) =>
    unit === 'in' ? `${inches.toFixed(1)}"` : `${(inches * 2.54).toFixed(1)} cm`;

  const downloadSVG = () => {
    if (!svgRef.current) return;
    const data = new XMLSerializer().serializeToString(svgRef.current);
    const blob = new Blob([data], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${garment.id}-${fit.toLowerCase()}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const hasStandCollar = neck === 'Mandarin / Band Collar' || neck === 'Chinese Collar';

  return (
    <div className="bg-white rounded-2xl border-2 border-indiaGreen-600 shadow-sm overflow-hidden print-canvas">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 bg-indiaGreen-50 border-b border-indiaGreen-600/20 no-print">
        <div className="flex items-center gap-2 text-indiaGreen-800 font-semibold">
          <Scissors className="w-5 h-5 text-saffron-500" />
          <span>{garment.name} — Front Bodice Half-Block (Cut on Fold)</span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={downloadSVG}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-saffron-500 hover:bg-saffron-600 text-white text-sm font-medium transition"
          >
            <Download className="w-4 h-4" />
            SVG
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indiaGreen-600 hover:bg-indiaGreen-700 text-white text-sm font-medium transition"
          >
            <Printer className="w-4 h-4" />
            Print
          </button>
        </div>
      </div>

      <div className="p-4 flex justify-center overflow-auto bg-white">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${Math.max(420, ox + wBot + 160)} ${Math.max(480, oy + hTotal + 110)}`}
          className="w-full max-w-2xl h-auto"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="draftGrid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#e2e8f0" strokeWidth="0.7" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#draftGrid)" />

          {/* Main Pattern Stencil */}
          <path
            d={buildPath()}
            fill="#FFF4EC"
            fillOpacity="0.65"
            stroke="#138808"
            strokeWidth="2.5"
          />

          {/* Seam Allowance Indicator */}
          <path
            d={buildPath()}
            fill="none"
            stroke="#FF6B00"
            strokeWidth="1.2"
            strokeDasharray="6 4"
            transform={`translate(${sa * 2}, ${-sa * 2})`}
          />

          {/* Center Fold Line */}
          <line
            x1={ox}
            y1={oy + neckDrop}
            x2={ox}
            y2={oy + hTotal}
            stroke="#0F6B06"
            strokeWidth="3"
          />
          <text
            x={ox - 14}
            y={oy + hTotal / 2}
            fill="#0F6B06"
            fontSize="12"
            fontWeight="700"
            textAnchor="middle"
            transform={`rotate(-90 ${ox - 14} ${oy + hTotal / 2})`}
          >
            PLACE ON FOLD (CUT 1)
          </text>

          {/* Grainline */}
          <line
            x1={ox + wMid * 0.45}
            y1={oy + hTotal * 0.35}
            x2={ox + wMid * 0.45}
            y2={oy + hTotal * 0.75}
            stroke="#FF6B00"
            strokeWidth="1.5"
          />
          <text
            x={ox + wMid * 0.45 + 6}
            y={oy + hTotal * 0.55}
            fill="#CC5000"
            fontSize="10"
            fontWeight="600"
          >
            GRAINLINE
          </text>

          {/* Annotations */}
          <text x={ox + wBot / 2} y={oy + hTotal + 22} fill="#138808" fontSize="12" fontWeight="700" textAnchor="middle">
            Hemline (1/4 width): {fmt(garment.id.includes('kurti') ? quarterHip * 1.18 : quarterHip)}
          </text>
          <text x={ox + wMid + 14} y={oy + armholeDepth} fill="#CC5000" fontSize="11" fontWeight="600">
            1/4 Chest + Ease: {fmt(quarterChest)}
          </text>
          <text x={ox + 10} y={28} fill="#0F6B06" fontSize="13" fontWeight="700">
            {garment.name} | {fit} | {fabric} | {neck}
          </text>

          {/* Optional Mandarin / Chinese Collar Band Piece */}
          {hasStandCollar && (
            <g transform={`translate(${ox}, ${oy + hTotal + 48})`}>
              <rect
                x="0"
                y="0"
                width={(neckCirc / 2) * scale}
                height={1.5 * scale}
                rx="4"
                fill="#EEF8EE"
                stroke="#138808"
                strokeWidth="2"
              />
              <text x="6" y={1.5 * scale + 16} fill="#0F6B06" fontSize="11" fontWeight="600">
                {neck} Band (Cut 2 on fold): {fmt(neckCirc / 2)} × {fmt(1.5)}
              </text>
            </g>
          )}
        </svg>
      </div>
    </div>
  );
};
