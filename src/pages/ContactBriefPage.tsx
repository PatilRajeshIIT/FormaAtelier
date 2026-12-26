import {BrandLinks} from '../components/BrandLinks'
import Button from '@mui/material/Button'
import {Mast,essays,model,stone,covers} from '../components/Chapters'
import { useState } from 'react';
import { Check, Copy, Download, Edit3 } from 'lucide-react';
import { BRAND } from '../config/brand';
import { MATERIALS } from '../data/materials';
import {
  type ConsultationBriefData,
  formatConsultationBriefText,
  INPUT_LIMITS,

  sanitizeTextInput,
  validateConsultationBrief,
} from '../lib/security';

const PROJECT_TYPES = [
  'New Residential Architecture',
  'Full Interior Architecture',
  'Boutique Hospitality Concept',
  'Commercial Workspace Atrium',
  'Architectural Renovation Study',
];

const PROPERTY_TYPES = [
  'Private Residence / Villa',
  'Urban Loft / Penthouse',
  'Boutique Sanctuary / Retreat',
  'Commercial Studio / Office',
  'Gallery / Cultural Space',
];

const DESIGN_STYLES = [
  'Warm Architectural Minimalism',
  'Mediterranean Courtyard Modern',
  'Sustainable Earth & Timber',
  'Quiet Monochromatic Luxury',
  'Adaptive Industrial Calm',
];

const SPACE_OPTIONS = [
  'Living Salon',
  'Courtyard / Reflecting Pool',
  'Kitchen & Dining Monolith',
  'Primary Sanctuary Suite',
  'Library / Study Alcove',
  'Atrium / Reception Hall',
  'Outdoor Shaded Terrace',
  'Acoustic Focus Rooms',
];

const BUDGET_RANGES = [
  'Conceptual Study Tier A (Indicative)',
  'Residential Craft Tier B (Indicative)',
  'Bespoke Pavilion Tier C (Indicative)',
  'Commercial / Hospitality Tier D (Indicative)',
  'Exploratory — To Be Defined',
];

const TIMELINE_OPTIONS = [
  'Concept Exploration (1–3 Months)',
  'Phased Design Study (3–6 Months)',
  'Comprehensive Architectural Cycle (6–12 Months)',
  'Long-Horizon Planning (12+ Months)',
];

const INITIAL_BRIEF: ConsultationBriefData = {
  projectType: 'New Residential Architecture',
  propertyType: 'Private Residence / Villa',
  approximateArea: '4,200 sq ft',
  designStyle: 'Warm Architectural Minimalism',
  requiredSpaces: ['Living Salon', 'Courtyard / Reflecting Pool', 'Primary Sanctuary Suite'],
  materialPreferences: ['Travertine', 'Natural Oak', 'Brushed Brass'],
  indicativeBudget: 'Residential Craft Tier B (Indicative)',
  preferredTimeline: 'Phased Design Study (3–6 Months)',
  additionalRequirements: '',
};

export function ContactBriefPage({palette}:{palette?:string[]}) {
  // Strictly temporary in-memory React state — zero localStorage/cookie persistence or transmission
  const [brief, setBrief] = useState<ConsultationBriefData>(()=>palette?{...INITIAL_BRIEF,materialPreferences:palette}:INITIAL_BRIEF);
  const [errors, setErrors] = useState<Partial<Record<keyof ConsultationBriefData, string>>>({});
  const [mode, setMode] = useState<'edit' | 'preview'>('edit');
  const [copied, setCopied] = useState(false);
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const toggleArrayItem = (field: 'requiredSpaces' | 'materialPreferences', value: string) => {
    setBrief((prev) => {
      const current = prev[field];
      const next = current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value];
      return { ...prev, [field]: next };
    });
  };

  const handleGeneratePreview = (event: React.FormEvent) => {
    event.preventDefault();
    const validation = validateConsultationBrief(brief);
    setErrors(validation.errors);
    if (validation.valid) {
      setMode('preview');
      setCopied(false);
      setExportNotice(null);
    }
  };

  const formattedText = formatConsultationBriefText(brief);

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setExportNotice('Clipboard permission unavailable. Use the Download .txt Export button instead.');
    }
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([formattedText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'forma-atelier-conceptual-brief.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setExportNotice('Local text brief exported to your device. No data left your browser.');
  };




  return (
    <div className="book ContactBrief">
      {/* Header */}
      <Mast src={covers[5]} title="Your project brief" label="Private workspace" summary="Build, preview and export a sample brief on this device. No booking is made. Your entries clear when you leave."/>

      {/* Interactive Brief Builder / Preview */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          {mode === 'edit' ? (
            <form
              onSubmit={handleGeneratePreview}
              noValidate
              className="grid grid-cols-1 gap-10 lg:grid-cols-12"
            >
              <div className="space-y-8 lg:col-span-8">
                {/* Typology & Scale */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="brief-project-type"
                      className="block text-xs font-semibold tracking-[0.04em] text-[#f6eee1]"
                    >
                      Project Type
                    </label>
                    <select
                      id="brief-project-type"
                      value={brief.projectType}
                      onChange={(e) => setBrief({ ...brief, projectType: e.target.value })}
                      className="mt-2 min-h-[44px] w-full border border-[#efdebf]/20 bg-[#1b1e1d] px-3.5 py-2.5 text-sm text-[#f6eee1]"
                    >
                      {PROJECT_TYPES.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.projectType && (
                      <p className="mt-1.5 text-xs text-[#ffb19e]">{errors.projectType}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="brief-property-type"
                      className="block text-xs font-semibold tracking-[0.04em] text-[#f6eee1]"
                    >
                      Property Type
                    </label>
                    <select
                      id="brief-property-type"
                      value={brief.propertyType}
                      onChange={(e) => setBrief({ ...brief, propertyType: e.target.value })}
                      className="mt-2 min-h-[44px] w-full border border-[#efdebf]/20 bg-[#1b1e1d] px-3.5 py-2.5 text-sm text-[#f6eee1]"
                    >
                      {PROPERTY_TYPES.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.propertyType && (
                      <p className="mt-1.5 text-xs text-[#ffb19e]">{errors.propertyType}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="brief-area"
                      className="block text-xs font-semibold tracking-[0.04em] text-[#f6eee1]"
                    >
                      Approximate Area (Illustrative)
                    </label>
                    <input
                      id="brief-area"
                      type="text"
                      maxLength={INPUT_LIMITS.areaMaxChars}
                      value={brief.approximateArea}
                      onChange={(e) =>
                        setBrief({
                          ...brief,
                          approximateArea: sanitizeTextInput(e.target.value, INPUT_LIMITS.areaMaxChars),
                        })
                      }
                      placeholder="e.g., 3,800 sq ft or 350 sq m"
                      className="mt-2 min-h-[44px] w-full border border-[#efdebf]/20 bg-[#1b1e1d] px-3.5 py-2.5 text-sm text-[#f6eee1]"
                    />
                    {errors.approximateArea && (
                      <p className="mt-1.5 text-xs text-[#ffb19e]">{errors.approximateArea}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="brief-style"
                      className="block text-xs font-semibold tracking-[0.04em] text-[#f6eee1]"
                    >
                      Preferred Design Style
                    </label>
                    <select
                      id="brief-style"
                      value={brief.designStyle}
                      onChange={(e) => setBrief({ ...brief, designStyle: e.target.value })}
                      className="mt-2 min-h-[44px] w-full border border-[#efdebf]/20 bg-[#1b1e1d] px-3.5 py-2.5 text-sm text-[#f6eee1]"
                    >
                      {DESIGN_STYLES.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Required Spaces Multi-Select */}
                <fieldset className="border-t border-[#efdebf]/12 pt-6">
                  <legend className="text-xs font-semibold tracking-[0.04em] text-[#f6eee1]">
                    Required Spatial Zones
                  </legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {SPACE_OPTIONS.map((space) => {
                      const active = brief.requiredSpaces.includes(space);
                      return (
                        <button
                          key={space}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleArrayItem('requiredSpaces', space)}
                          className={`min-h-[40px] whitespace-nowrap px-3.5 py-2 text-xs font-medium transition-colors ${
                            active
                              ? 'bg-[#393228] text-[#F9F7F2]'
                              : 'border border-[#efdebf]/18 bg-[#1b1e1d] text-[#f6eee1] hover:border-[#8B7257]'
                          }`}
                        >
                          {space}
                        </button>
                      );
                    })}
                  </div>
                  {errors.requiredSpaces && (
                    <p className="mt-2 text-xs text-[#ffb19e]">{errors.requiredSpaces}</p>
                  )}
                </fieldset>

                {/* Material Preferences Multi-Select */}
                <fieldset className="border-t border-[#efdebf]/12 pt-6">
                  <legend className="text-xs font-semibold tracking-[0.04em] text-[#f6eee1]">
                    Material Preferences
                  </legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {MATERIALS.map((mat) => {
                      const active = brief.materialPreferences.includes(mat.name);
                      return (
                        <button
                          key={mat.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleArrayItem('materialPreferences', mat.name)}
                          className={`inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap px-3.5 py-2 text-xs font-medium transition-colors ${
                            active
                              ? 'bg-[#393228] text-[#F9F7F2]'
                              : 'border border-[#efdebf]/18 bg-[#1b1e1d] text-[#f6eee1] hover:border-[#8B7257]'
                          }`}
                        >
                          <span
                            className="h-3 w-3 shrink-0 border border-white/40"
                            style={{ backgroundColor: mat.baseHex }}
                          />
                          <span>{mat.name}</span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.materialPreferences && (
                    <p className="mt-2 text-xs text-[#ffb19e]">{errors.materialPreferences}</p>
                  )}
                </fieldset>

                {/* Budget & Timeline */}
                <div className="grid grid-cols-1 gap-6 border-t border-[#efdebf]/12 pt-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="brief-budget"
                      className="block text-xs font-semibold tracking-[0.04em] text-[#f6eee1]"
                    >
                      Indicative Budget Tier
                    </label>
                    <select
                      id="brief-budget"
                      value={brief.indicativeBudget}
                      onChange={(e) => setBrief({ ...brief, indicativeBudget: e.target.value })}
                      className="mt-2 min-h-[44px] w-full border border-[#efdebf]/20 bg-[#1b1e1d] px-3.5 py-2.5 text-sm text-[#f6eee1]"
                    >
                      {BUDGET_RANGES.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="brief-timeline"
                      className="block text-xs font-semibold tracking-[0.04em] text-[#f6eee1]"
                    >
                      Preferred Conceptual Timeline
                    </label>
                    <select
                      id="brief-timeline"
                      value={brief.preferredTimeline}
                      onChange={(e) => setBrief({ ...brief, preferredTimeline: e.target.value })}
                      className="mt-2 min-h-[44px] w-full border border-[#efdebf]/20 bg-[#1b1e1d] px-3.5 py-2.5 text-sm text-[#f6eee1]"
                    >
                      {TIMELINE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Additional Notes with Strict Character Limit */}
                <div className="border-t border-[#efdebf]/12 pt-6">
                  <div className="flex items-baseline justify-between gap-2">
                    <label
                      htmlFor="brief-notes"
                      className="block text-xs font-semibold tracking-[0.04em] text-[#f6eee1]"
                    >
                      Additional Architectural Notes (Optional — Do Not Enter Private Personal Data)
                    </label>
                    <span className="text-xs text-[#c3bfb6] tabular-nums">
                      {brief.additionalRequirements.length} / {INPUT_LIMITS.notesMaxChars}
                    </span>
                  </div>
                  <textarea
                    id="brief-notes"
                    rows={4}
                    maxLength={INPUT_LIMITS.notesMaxChars}
                    value={brief.additionalRequirements}
                    onChange={(e) =>
                      setBrief({
                        ...brief,
                        additionalRequirements: sanitizeTextInput(
                          e.target.value,
                          INPUT_LIMITS.notesMaxChars,
                        ),
                      })
                    }
                    placeholder="Describe preferred daylight orientation, acoustic quietness, garden relationship, or spatial aspirations..."
                    className="mt-2 w-full border border-[#efdebf]/20 bg-[#1b1e1d] p-3.5 text-sm text-[#f6eee1]"
                  />
                  {errors.additionalRequirements && (
                    <p className="mt-1.5 text-xs text-[#ffb19e]">{errors.additionalRequirements}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Button variant="contained" type="submit" size="large" sx={{minHeight:48,px:4}}>
                    Generate Structured Brief Preview
                  </Button>
                  <button
                    type="button"
                    onClick={() => {
                      setBrief(INITIAL_BRIEF);
                      setErrors({});
                    }}
                    className="min-h-[48px] border border-[#efdebf]/20 px-6 py-3 text-sm font-medium text-[#f6eee1] transition-colors hover:bg-[#282a27]"
                  >
                    Reset Defaults
                  </button>
                </div>
              </div>

              {/* Right Column: Live Privacy & Architecture Brief Safeguard Notes */}
              <aside className="lg:col-span-4"><div className="window"><img key={brief.designStyle} src={[covers[5],covers[0],covers[1],covers[2],covers[4]][DESIGN_STYLES.indexOf(brief.designStyle)]} alt={'Concept inspiration for '+brief.designStyle}/></div>
                <div className="mood" aria-live="polite">
                <span className="caps">Your inspiration board</span>
                <h3>{brief.designStyle}</h3>
                <div>{MATERIALS.filter(m=>brief.materialPreferences.includes(m.name)).map(m=><span key={m.id} title={m.name} aria-label={m.name} style={{background:'linear-gradient(120deg,'+m.baseHex+','+m.secondaryHex+')'}}/>)}</div>
                <p>{brief.materialPreferences.join(' · ') || 'Choose a material'}</p></div>
                <div className="border border-[#efdebf]/12 bg-[#282a27]/55 p-6 sm:p-8">
                  <p className="text-xs font-medium tracking-[0.06em] text-[#e6c393]">
                    Local draft
                  </p>
                  <h2 className="mt-2 font-serif text-2xl text-[#f6eee1]">
                    Your brief stays here.
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#c3bfb6]">
                    <li>— No name, phone, email, or street address is collected.</li>
                    <li>— Nothing is transmitted to any external server or API.</li>
                    <li>— Inputs exist only in temporary browser memory and clear on reload.</li>
                    <li>— Export generates a clean local plain-text file directly on your device.</li>
                  </ul>
                </div>
              </aside>
            </form>
          ) : (
            /* Structured Brief Preview State */
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="border border-[#efdebf]/15 bg-[#1b1e1d] p-6 sm:p-10 lg:col-span-8">
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#efdebf]/12 pb-6">
                  <div>
                    <p className="text-xs font-medium tracking-[0.08em] text-[#e6c393]">
                      Local Conceptual Brief Preview
                    </p>
                    <h2 className="mt-1 font-serif text-3xl text-[#f6eee1]">
                      {brief.projectType}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMode('edit')}
                    className="inline-flex min-h-[42px] items-center gap-2 border border-[#efdebf]/20 px-4 py-2 text-xs font-medium text-[#f6eee1] hover:bg-[#282a27]"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    <span>Edit Brief</span>
                  </button>
                </div>

                <dl className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-[#c3bfb6]">Property Typology</dt>
                    <dd className="mt-1 text-sm font-medium text-[#f6eee1]">{brief.propertyType}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#c3bfb6]">Approximate Area</dt>
                    <dd className="mt-1 text-sm font-medium text-[#f6eee1] tabular-nums">
                      {brief.approximateArea}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#c3bfb6]">Preferred Design Style</dt>
                    <dd className="mt-1 text-sm font-medium text-[#f6eee1]">{brief.designStyle}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#c3bfb6]">Indicative Budget Tier</dt>
                    <dd className="mt-1 text-sm font-medium text-[#f6eee1]">{brief.indicativeBudget}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#c3bfb6]">Preferred Timeline</dt>
                    <dd className="mt-1 text-sm font-medium text-[#f6eee1]">{brief.preferredTimeline}</dd>
                  </div>
                </dl>

                <div className="mt-6 border-t border-[#efdebf]/12 pt-5">
                  <p className="text-xs text-[#c3bfb6]">Required Spatial Zones</p>
                  <p className="mt-1.5 text-sm text-[#f6eee1]">{brief.requiredSpaces.join(' · ')}</p>
                </div>

                <div className="mt-5 border-t border-[#efdebf]/12 pt-5">
                  <p className="text-xs text-[#c3bfb6]">Selected Material Palette</p>
                  <p className="mt-1.5 text-sm text-[#f6eee1]">
                    {brief.materialPreferences.join(' · ')}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#efdebf]/12 pt-5">
                  <p className="text-xs text-[#c3bfb6]">Additional Architectural Notes</p>
                  <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-[#f6eee1]">
                    {brief.additionalRequirements.trim() || 'None specified.'}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#efdebf]/12 pt-6">
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex min-h-[46px] items-center gap-2 bg-[#393228] px-6 py-3 text-sm font-medium text-[#F9F7F2] transition-colors hover:bg-[#6E5841]"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    <span>{copied ? 'Brief Copied' : 'Copy Plain-Text Brief'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadTxt}
                    className="inline-flex min-h-[46px] items-center gap-2 border border-[#efdebf]/25 bg-[#1b1e1d] px-6 py-3 text-sm font-medium text-[#f6eee1] transition-colors hover:bg-[#282a27]"
                  >
                    <Download className="h-4 w-4" />
                    <span>Export Local .txt</span>
                  </button>
                </div>

                {exportNotice && (
                  <p role="status" className="mt-4 text-xs text-[#e6c393]">
                    {exportNotice}
                  </p>
                )}
              </div>

              <div className="border border-[#efdebf]/12 bg-[#282a27]/55 p-6 sm:p-8 lg:col-span-4">
                <p className="text-xs font-medium tracking-[0.06em] text-[#e6c393]">
                  Plain-Text Output Preview
                </p>
                <pre className="mt-3 max-h-[420px] overflow-auto border border-[#efdebf]/12 bg-[#1b1e1d] p-4 font-sans text-[11px] leading-relaxed text-[#f6eee1] whitespace-pre-wrap">
                  {formattedText}
                </pre>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Clearly Separated Commercial Website-Development Inquiry for NOETILUX AI */}
      <section className="border-t border-[#efdebf]/12 bg-[#393228] py-16 text-[#F9F7F2] lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.08em] text-[#A89A86]">
                Website Development Inquiries Only — Separate From Fictional Studio
              </p>
              <h2 className="mt-2 font-serif text-3xl text-[#F9F7F2] sm:text-4xl">
                {BRAND.noetiluxInquiry.heading}
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#EDE8DF]/80">
                For a custom website or a project quote, contact NOETILUX AI directly. Your sample brief stays on this device.
              </p>
            </div>
            <div className="lg:col-span-5"><BrandLinks/></div>
          </div>
        </div>
      </section>
    </div>
  );
}
