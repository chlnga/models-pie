import type { Dimension } from '../../types';
import type { Rating } from '../../codenames/types';

const DIMENSIONS: ReadonlyArray<{ key: Dimension; label: string }> = [
  { key: 'good', label: 'Good' },
  { key: 'cheap', label: 'Cheap' },
  { key: 'fast', label: 'Fast' },
];

interface RatingBarsProps {
  rating: Rating;
  /** The codename's name, used in the accessible label. */
  name: string;
}

/**
 * The good / cheap / fast rating for one codename, as three five-segment bars. The bars are
 * decorative: the visible "n/5" values carry the information, including to screen readers.
 */
export default function RatingBars({ rating, name }: RatingBarsProps) {
  return (
    <ul className="rating" aria-label={`Our rating for ${name}. Not a benchmark.`}>
      {DIMENSIONS.map(({ key, label }) => (
        <li key={key} className={`rating__row rating__row--${key}`}>
          <span className="rating__label">{label}</span>
          <span className="rating__track" aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i} className={`rating__seg${i < rating[key] ? ' is-on' : ''}`} />
            ))}
          </span>
          <span className="rating__value">{rating[key]}/5</span>
        </li>
      ))}
    </ul>
  );
}
