interface SourceLinksProps {
  urls: readonly string[];
  /** What these urls are the sources for. Each link's accessible name says so, because the
   *  visible link text is only a number. */
  subject: string;
}

/** A numbered list of outbound source links. Numbers keep the cards compact. */
export default function SourceLinks({ urls, subject }: SourceLinksProps) {
  return (
    <>
      {urls.map((url, i) => (
        <span key={url}>
          {i > 0 && ', '}
          <a
            href={url}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`Source ${i + 1} for ${subject}`}
          >
            {i + 1}
          </a>
        </span>
      ))}
    </>
  );
}
