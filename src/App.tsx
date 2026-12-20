import React, { useMemo, useState } from 'react';
import { Ruler, Shirt, Sparkles } from 'lucide-react';
import {
  Category,
  FabricType,
  FitType,
  GARMENT_STYLES,
  NeckType
} from './data/garments';
import { StencilCanvas } from './components/StencilCanvas';

const CATEGORIES: Category[] = ['Men', 'Women', 'Kids'];
const FITS: FitType[] = ['Fitted', 'Regular', 'Relaxed', 'Oversized'];
const FABRICS: FabricType[] = ['Woven', 'Knits'];
const NECKS: NeckType[] = [
  'Crew Neck',
  'V-Neck',
  'Boat Neck',
  'Scoop Neck',
  'Mandarin / Band Collar',
  'Chinese Collar'
];

export default function App() {
  const [category, setCategory] = useState<Category>('Men');
  const [selectedStyleId, setSelectedStyleId] = useState<string>(GARMENT_STYLES[0].id);
  const [unit, setUnit] = useState<'in' | 'cm'>('in');
  const [fit, setFit] = useState<FitType>(GARMENT_STYLES[0].defaultFit);
  const [fabric, setFabric] = useState<FabricType>(GARMENT_STYLES[0].defaultFabric);
  const [neck, setNeck] = useState<NeckType>(GARMENT_STYLES[0].defaultNeck);
  const [values, setValues] = useState<Record<string, number>>(() =>
    Object.fromEntries(GARMENT_STYLES[0].measurements.map((m) => [m.key, m.defaultInches]))
  );

  const filteredStyles = useMemo(
    () => GARMENT_STYLES.filter((g) => g.category === category),
    [category]
  );

  const activeGarment = useMemo(
    () => GARMENT_STYLES.find((g) => g.id === selectedStyleId) || filteredStyles[0],
    [selectedStyleId, filteredStyles]
  );

  const applyGarmentPresets = (styleId: string) => {
    const g = GARMENT_STYLES.find((item) => item.id === styleId);
    if (!g) return;
    setSelectedStyleId(g.id);
    setFit(g.defaultFit);
    setFabric(g.defaultFabric);
    setNeck(g.defaultNeck);
    setValues(Object.fromEntries(g.measurements.map((m) => [m.key, m.defaultInches])));
  };

  const handleCategoryChange = (cat: Category) => {
    setCategory(cat);
    const first = GARMENT_STYLES.find((g) => g.category === cat);
    if (first) applyGarmentPresets(first.id);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Tri-Color Header Bar */}
      <header className="no-print border-b border-slate-200 bg-white sticky top-0 z-10">
        <div className="h-1.5 w-full flex">
          <div className="flex-1 bg-saffron-500" />
          <div className="flex-1 bg-white" />
          <div className="flex-1 bg-indiaGreen-600" />
        </div>
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-saffron-500 text-white flex items-center justify-center font-bold shadow-sm">
              <Shirt className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 leading-tight">
                Garment Pattern Stencil Studio
              </h1>
              <p className="text-xs text-indiaGreen-700 font-medium">
                Web • iOS • Android Ready (React + Capacitor)
              </p>
            </div>
          </div>

          <div className="flex items-center bg-slate-100 rounded-lg p-1 text-xs font-semibold">
            {(['in', 'cm'] as const).map((u) => (
              <button
                key={u}
                onClick={() => setUnit(u)}
                className={`px-3 py-1 rounded-md transition ${
                  unit === u
                    ? 'bg-indiaGreen-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {u.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl w-full mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
        {/* Controls Column */}
        <section className="lg:col-span-4 space-y-5 no-print">
          {/* 1. Garment Style */}
          <div className="p-4 rounded-2xl border border-saffron-500/30 bg-saffron-50/40 space-y-3">
            <div className="flex items-center gap-2 font-bold text-saffron-700 text-sm">
              <Shirt className="w-4 h-4" />
              <span>1. Garment Style</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`py-1.5 rounded-lg text-sm font-semibold border transition ${
                    category === cat
                      ? 'bg-saffron-500 text-white border-saffron-500'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-saffron-500'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <select
              value={activeGarment.id}
              onChange={(e) => applyGarmentPresets(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-saffron-500"
            >
              {filteredStyles.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </select>
            <p className="text-xs text-slate-600">{activeGarment.description}</p>
          </div>

          {/* 2. Body Measurements (Dynamic per garment) */}
          <div className="p-4 rounded-2xl border border-indiaGreen-600/30 bg-indiaGreen-50/40 space-y-3">
            <div className="flex items-center gap-2 font-bold text-indiaGreen-800 text-sm">
              <Ruler className="w-4 h-4" />
              <span>2. Body Measurements ({unit})</span>
            </div>
            <div className="space-y-2.5">
              {activeGarment.measurements.map((m) => {
                const rawIn = values[m.key] ?? m.defaultInches;
                const displayVal = unit === 'in' ? rawIn : +(rawIn * 2.54).toFixed(1);
                return (
                  <label key={m.key} className="block text-xs">
                    <div className="flex justify-between font-medium text-slate-700 mb-1">
                      <span>{m.label}</span>
                      <span className="text-indiaGreen-700 font-bold">
                        {displayVal} {unit}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={m.min}
                      max={m.max}
                      step={0.5}
                      value={rawIn}
                      onChange={(e) =>
                        setValues((prev) => ({
                          ...prev,
                          [m.key]: parseFloat(e.target.value)
                        }))
                      }
                      className="w-full accent-indiaGreen-600"
                    />
                  </label>
                );
              })}
            </div>
          </div>

          {/* 3. Fit, Fabric & Neck Style */}
          <div className="p-4 rounded-2xl border border-slate-200 bg-white space-y-3 shadow-sm">
            <div className="flex items-center gap-2 font-bold text-slate-800 text-sm">
              <Sparkles className="w-4 h-4 text-saffron-500" />
              <span>3. Fit, Fabric & Neckline</span>
            </div>

            <div>
              <span className="text-xs font-semibold text-slate-600 block mb-1">Fit</span>
              <div className="grid grid-cols-2 gap-1.5">
                {FITS.map((f) => (
                  <button
                    key={f}
                    onClick={() => setFit(f)}
                    className={`py-1.5 rounded-lg text-xs font-semibold border transition ${
                      fit === f
                        ? 'bg-saffron-500 text-white border-saffron-500'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs font-semibold text-slate-600 block mb-1">Fabric Type</span>
              <div className="grid grid-cols-2 gap-1.5">
                {FABRICS.map((fab) => (
                  <button
                    key={fab}
                    onClick={() => setFabric(fab)}
                    className={`py-1.5 rounded-lg text-xs font-semibold border transition ${
                      fabric === fab
                        ? 'bg-indiaGreen-600 text-white border-indiaGreen-600'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    {fab}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs font-semibold text-slate-600 block mb-1">Neck / Collar</span>
              <select
                value={neck}
                onChange={(e) => setNeck(e.target.value as NeckType)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium bg-white"
              >
                {NECKS.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Live Stencil Output Column */}
        <section className="lg:col-span-8">
          <StencilCanvas
            garment={activeGarment}
            values={values}
            unit={unit}
            fit={fit}
            fabric={fabric}
            neck={neck}
          />
        </section>
      </main>
    </div>
  );
}
