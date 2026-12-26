import {Mast,essays,model,stone,covers} from '../components/Chapters'
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  getMaterialById,
  MATERIALS,
  ROOM_PRESETS,
  type MaterialSlot,
} from '../data/materials';
import { buildHref } from '../lib/router';
import { MaterialRoomCanvas } from '../components/MaterialRoomCanvas';
import { SpatialPavilion3D } from '../components/SpatialPavilion3D';

interface MaterialsPageProps {
  onNavigate: (path: string) => void;
  reducedMotion: boolean;
}

const SLOT_LABELS: { id: MaterialSlot; label: string }[] = [
  { id: 'wall', label: 'Primary Walls' },
  { id: 'floor', label: 'Floor Plane' },
  { id: 'millwork', label: 'Joinery & Hearth' },
  { id: 'accent', label: 'Metal & Textile' },
];

export function MaterialsPage({ onNavigate, reducedMotion }: MaterialsPageProps) {
  const [selectedMaterialId, setSelectedMaterialId] = useState<string>('travertine');
  const [activeSlot, setActiveSlot] = useState<MaterialSlot>('wall');
  const [daylightMode, setDaylightMode] = useState<'morning' | 'golden' | 'dusk'>('golden');

  const [assignments, setAssignments] = useState<Record<MaterialSlot, string>>({
    wall: 'travertine',
    floor: 'natural-oak',
    millwork: 'walnut',
    accent: 'brushed-brass',
  });

  const inspectedMaterial = getMaterialById(selectedMaterialId);
  const wallMat = getMaterialById(assignments.wall);
  const floorMat = getMaterialById(assignments.floor);
  const millworkMat = getMaterialById(assignments.millwork);
  const accentMat = getMaterialById(assignments.accent);

  const handleSelectMaterial = (materialId: string) => {
    setSelectedMaterialId(materialId);
    const mat = getMaterialById(materialId);
    // Assign immediately to the currently targeted architectural surface so the visualization reacts live
    setAssignments((prev) => ({
      ...prev,
      [activeSlot]: mat.id,
    }));
  };

  const handleApplyPreset = (presetId: string) => {
    const preset = ROOM_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setAssignments({
      wall: preset.wall,
      floor: preset.floor,
      millwork: preset.millwork,
      accent: preset.accent,
    });
    setSelectedMaterialId(preset.wall);
  };

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="book Materials">
      {/* Header */}
      <Mast src={stone} title="Material library" label="Interactive studio" summary="Choose a surface, change the light and take the palette into the 3D pavilion. These studies are illustrative."/>

      {/* Interactive Material Explorer & Live Room Composition */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          {/* Curated Presets + Target Surface Selector + Daylight Controls */}
          <div className="mb-8 flex flex-col gap-6 border border-[#efdebf]/12 bg-[#282a27]/45 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-medium text-[#e6c393]">1. Choose Surface to Update</p>
              <div className="mt-2.5 flex flex-wrap gap-2" role="tablist" aria-label="Target room surface">
                {SLOT_LABELS.map((slot) => (
                  <button
                    key={slot.id}
                    role="tab"
                    type="button"
                    aria-selected={activeSlot === slot.id}
                    onClick={() => {
                      setActiveSlot(slot.id);
                      setSelectedMaterialId(assignments[slot.id]);
                    }}
                    className={`min-h-[40px] whitespace-nowrap px-3.5 py-2 text-xs font-medium transition-colors ${
                      activeSlot === slot.id
                        ? 'bg-[#393228] text-[#F9F7F2]'
                        : 'border border-[#efdebf]/15 bg-[#1b1e1d] text-[#f6eee1] hover:border-[#8B7257]'
                    }`}
                  >
                    {slot.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-end gap-6">
              <div>
                <p className="text-xs font-medium text-[#e6c393]">Curated Palettes</p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {ROOM_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleApplyPreset(preset.id)}
                      className="min-h-[40px] whitespace-nowrap border border-[#efdebf]/15 bg-[#1b1e1d] px-3 py-2 text-xs font-medium text-[#f6eee1] transition-colors hover:border-[#8B7257] hover:bg-[#282a27]"
                    >
                      {preset.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-[#e6c393]">Daylight Study</p>
                <div className="mt-2.5 flex gap-1.5">
                  {(['morning', 'golden', 'dusk'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setDaylightMode(mode)}
                      aria-pressed={daylightMode === mode}
                      className={`min-h-[40px] whitespace-nowrap px-3 py-2 text-xs font-medium capitalize transition-colors ${
                        daylightMode === mode
                          ? 'bg-[#6E5841] text-[#F9F7F2]'
                          : 'border border-[#efdebf]/15 bg-[#1b1e1d] text-[#f6eee1] hover:bg-[#282a27]'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main Split: Live Interactive Room + Material Dossier */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <MaterialRoomCanvas
                wallMaterial={wallMat}
                floorMaterial={floorMat}
                millworkMaterial={millworkMat}
                accentMaterial={accentMat}
                daylightMode={daylightMode}
              />
            </div>

            {/* Selected Material Specimen Card */}
            <div className="flex flex-col justify-between border border-[#efdebf]/12 bg-[#1b1e1d] p-6 sm:p-8 lg:col-span-4">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#c3bfb6]">
                  <span>Material Specimen</span>
                  <span className="text-[#e6c393]">
                    Applied to {SLOT_LABELS.find((s) => s.id === activeSlot)?.label}
                  </span>
                </div>

                <div
                  className="mt-4 h-28 w-full border border-[#efdebf]/15"
                  style={{
                    background: `linear-gradient(135deg, ${inspectedMaterial.baseHex} 0%, ${inspectedMaterial.secondaryHex} 60%, ${inspectedMaterial.veinHex} 100%)`,
                  }}
                />

                <h2 className="mt-5 font-serif text-3xl text-[#f6eee1]">
                  {inspectedMaterial.name}
                </h2>
                <p className="mt-1 text-xs text-[#c3bfb6]">
                  {inspectedMaterial.originNote} · {inspectedMaterial.finish}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#c3bfb6]">
                  {inspectedMaterial.description}
                </p>

                {/* Color Palette */}
                <div className="mt-6 border-t border-[#efdebf]/12 pt-5">
                  <p className="text-xs font-medium text-[#f6eee1]">Chromatic Palette</p>
                  <div className="mt-3 grid grid-cols-3 gap-2.5">
                    {inspectedMaterial.palette.map((tone) => (
                      <div key={tone.label}>
                        <div
                          className="h-8 w-full border border-[#efdebf]/15"
                          style={{ backgroundColor: tone.hex }}
                        />
                        <p className="mt-1 text-[11px] font-medium text-[#f6eee1]">{tone.label}</p>
                        <p className="text-[10px] text-[#c3bfb6] tabular-nums">{tone.hex}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Suggested Architectural Applications */}
                <div className="mt-6 border-t border-[#efdebf]/12 pt-5">
                  <p className="text-xs font-medium text-[#f6eee1]">
                    Suggested Architectural Applications
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-[#c3bfb6]">
                    {inspectedMaterial.applications.map((app) => (
                      <li key={app}>— {app}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 border-t border-[#efdebf]/12 pt-4 text-xs text-[#c3bfb6]">
                <p>Tactile Profile: <span className="text-[#f6eee1]">{inspectedMaterial.tactileProfile}</span></p>
                <p className="mt-1">Light Response: <span className="text-[#f6eee1]">{inspectedMaterial.lightResponse}</span></p>
              </div>
            </div>
          </div>

          {/* 8 Selectable Material Swatches Grid */}
          <div className="mt-8">
            <p className="mb-4 text-xs font-medium tracking-[0.06em] text-[#e6c393]">
              2. Select Material Finish to Apply to {SLOT_LABELS.find((s) => s.id === activeSlot)?.label}
            </p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
              {MATERIALS.map((mat) => {
                const isAssignedToActive = assignments[activeSlot] === mat.id;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => handleSelectMaterial(mat.id)}
                    aria-pressed={isAssignedToActive}
                    className={`flex flex-col border p-3 text-left transition-colors ${
                      isAssignedToActive
                        ? 'border-[#efdebf] bg-[#282a27]'
                        : 'border-[#efdebf]/12 bg-[#1b1e1d] hover:border-[#8B7257]'
                    }`}
                  >
                    <div
                      className="h-14 w-full border border-[#efdebf]/12"
                      style={{
                        background: `linear-gradient(135deg, ${mat.baseHex} 0%, ${mat.secondaryHex} 65%, ${mat.veinHex} 100%)`,
                      }}
                    />
                    <span className="mt-2.5 font-serif text-base text-[#f6eee1]">{mat.name}</span>
                    <span className="mt-0.5 text-[11px] text-[#c3bfb6]">
                      {isAssignedToActive ? 'Active' : mat.baseHex}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Spatial Design Interaction — Procedural 3D Architectural Massing Model */}
      <section className="border-t border-[#efdebf]/12 bg-[#282a27]/45 py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-xs font-medium tracking-[0.08em] text-[#e6c393]">
                Spatial Design Interaction · Procedural 3D Massing
              </p>
              <h2 className="mt-2 font-serif text-3xl text-[#f6eee1] sm:text-5xl">
                Interactive Architectural Pavilion Model
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#c3bfb6] sm:text-base">
                Orbit the procedural courtyard residence, switch architectural camera angles, and
                separate structural layers using the exploded structure slider. Your selected wall,
                floor, joinery, and metal finishes above synchronize directly with the 3D geometry.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p className="text-xs text-[#c3bfb6]">
                Press <kbd className="border border-[#efdebf]/20 bg-[#1b1e1d] px-1.5 py-0.5 font-sans text-[11px]">H</kbd> to toggle controls · Includes 2D fallback &amp; reduced-motion support
              </p>
            </div>
          </div>

          <SpatialPavilion3D
            wallHex={wallMat.baseHex}
            floorHex={floorMat.baseHex}
            millworkHex={millworkMat.baseHex}
            accentHex={accentMat.baseHex}
            reducedMotion={reducedMotion}
          />

          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#efdebf]/12 pt-6 sm:flex-row sm:items-center">
            <p className="text-xs text-[#c3bfb6]">
              Conceptual spatial massing demonstration — all geometry and textures generated procedurally in-browser.
            </p>
            <a
              href={buildHref('/contact')}
              onClick={(e) => handleLink(e, '/contact')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#f6eee1] underline decoration-[#8B7257] underline-offset-4 hover:text-[#e6c393]"
            >
              <span>Include Selected Palette in Brief Studio</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
