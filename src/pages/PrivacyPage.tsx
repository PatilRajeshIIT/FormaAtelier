import {Mast,essays,model,stone,covers} from '../components/Chapters'
import { ArrowLeft } from 'lucide-react';
import { BRAND } from '../config/brand';
import { buildHref } from '../lib/router';

interface PrivacyPageProps {
  onNavigate: (path: string) => void;
}

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="book Privacy">
      <Mast src={stone} title="Privacy & disclosure" label="Forma Atelier" summary="A fictional studio created by NOETILUX AI for demonstration."/>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-[920px] space-y-10 px-5 sm:px-8">
          <div className="border-t border-[#efdebf]/12 pt-6">
            <h2 className="font-serif text-2xl text-[#f6eee1]">
              1. Fictional Concept Demonstration Status
            </h2>
            <p className="mt-3 text-sm leading-[1.8] text-[#c3bfb6]">
              {BRAND.disclosureFull} No projects, specifications, materials, or editorial articles on
              this site represent actual completed buildings, licensed architectural stamps, real
              client testimonials, or regulatory certifications.
            </p>
          </div>

          <div className="border-t border-[#efdebf]/12 pt-6">
            <h2 className="font-serif text-2xl text-[#f6eee1]">
              2. Zero Personal Information Collection or Storage
            </h2>
            <p className="mt-3 text-sm leading-[1.8] text-[#c3bfb6]">
              This demonstration operates strictly as an independent client-side application with no
              backend database, no user accounts, no analytics trackers, and no cookies. Selections
              made inside the Material Explorer, 3D Spatial Pavilion, and Consultation Brief Studio
              are held exclusively in temporary React component memory and cleared automatically
              upon closing or refreshing the browser tab.
            </p>
          </div>

          <div className="border-t border-[#efdebf]/12 pt-6">
            <h2 className="font-serif text-2xl text-[#f6eee1]">
              3. Input Sanitization &amp; External Link Isolation
            </h2>
            <p className="mt-3 text-sm leading-[1.8] text-[#c3bfb6]">
              All text inputs enforce strict length limits and strip raw HTML tags, control
              characters, and unsafe protocol tokens. External website-development inquiry links to
              NOETILUX AI are validated against an explicit scheme allowlist (<code>https:</code> and{' '}
              <code>mailto:</code>) and open with <code>rel="noopener noreferrer"</code> isolation.
            </p>
          </div>

          <div className="border-t border-[#efdebf]/12 pt-6">
            <h2 className="font-serif text-2xl text-[#f6eee1]">
              4. Search Engine Non-Indexing (Preview Mode)
            </h2>
            <p className="mt-3 text-sm leading-[1.8] text-[#c3bfb6]">
              Development and portfolio preview builds include{' '}
              <code>&lt;meta name="robots" content="noindex, nofollow" /&gt;</code> so preview URLs
              remain non-indexable until formally reviewed and approved for public hosting.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
