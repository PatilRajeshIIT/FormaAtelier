import { Mail } from 'lucide-react'
import { BRAND } from '../config/brand'
import { isSafeExternalUrl } from '../lib/security'
import { PlatformIcon } from './PlatformIcon'

export function BrandLinks(){
  const c = BRAND.noetiluxInquiry
  return <nav className="brand-links" aria-label="NOETILUX AI contact and social media">
    <div>
      {isSafeExternalUrl(c.emailHref) && <a href={c.emailHref} rel="noopener noreferrer">
        <Mail size={18}/>{c.email}
      </a>}
      {c.whatsappConfigured && isSafeExternalUrl(c.whatsappHref) &&
        <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label={'WhatsApp NOETILUX AI '+c.whatsappDisplay}>
          <PlatformIcon platform="whatsapp"/>{c.whatsappDisplay}
        </a>}
    </div>
    <div>{c.socials.filter(a=>isSafeExternalUrl(a.url)).map(a=>
      <a key={a.id} href={a.url} aria-label={a.ariaLabel} title={a.handle} target="_blank" rel="noopener noreferrer">
        <PlatformIcon platform={a.platform}/>{a.label}
      </a>)}
    </div>
  </nav>
}
