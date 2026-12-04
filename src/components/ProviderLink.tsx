interface ProviderLinkProps {
  name: string | null;
  url: string | null;
}

/**
 * A data provider's name, linked to its source when the dataset metadata carries a URL for
 * it. Renders nothing when the provider itself is unknown.
 */
export default function ProviderLink({ name, url }: ProviderLinkProps) {
  if (!name) return null;
  if (!url) return <>{name}</>;
  return (
    <a href={url} target="_blank" rel="noreferrer noopener">
      {name}
    </a>
  );
}
