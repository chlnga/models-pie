import { providerLink } from '../../codenames/lookup';
import type { ProviderEntry } from '../../codenames/types';
import CodenameCard from './CodenameCard';

interface ProviderSectionProps {
  entry: ProviderEntry;
}

/** One lab: how its naming works, a card per codename, and a link to its live models. */
export default function ProviderSection({ entry }: ProviderSectionProps) {
  const { provider, codenames } = entry;
  if (codenames.length === 0) return null;

  const lab = providerLink(provider);
  const title = provider.name.includes(provider.brand)
    ? provider.name
    : `${provider.name} (${provider.brand})`;

  return (
    <section id={provider.id} className="lab" aria-labelledby={`${provider.id}-title`}>
      <div>
        <h2 id={`${provider.id}-title`} className="lab__title">
          {title}
        </h2>
        <p className="lab__naming">
          <strong>How the naming works.</strong> {provider.naming}{' '}
          <a href={provider.sourceUrl} target="_blank" rel="noreferrer noopener">
            Source
          </a>
        </p>
      </div>
      <div className="lab__cards">
        {codenames.map((codename) => (
          <CodenameCard key={codename.id} codename={codename} />
        ))}
      </div>
      <a href={lab.href} className="lab__cta">
        {lab.label} <span aria-hidden="true">→</span>
      </a>
    </section>
  );
}
