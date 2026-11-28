// The photographs on the site are stand-ins from Wikimedia Commons, CC BY-SA 4.0; their credit belongs in the
// footer. Add a line here whenever a photograph is added. (Only the goal card's sunset remains: the other
// sections use illustrations, not photographs.)
const PHOTOS = [
  {
    author: 'Dimitrios Tzortzis',
    href: 'https://commons.wikimedia.org/wiki/File:Sunset_at_Acheloos_river_delta_01.jpg',
  },
] as const;

const LINK =
  'rounded-xs underline underline-offset-[0.2em] hover:text-on-dark focus-visible:text-on-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

export function PhotoCredits() {
  return (
    <p>
      {PHOTOS.length > 1 ? 'Photographs' : 'Photograph'}:{' '}
      {PHOTOS.map((photo, index) => (
        <span key={photo.href}>
          <a href={photo.href} className={LINK}>
            {photo.author}
          </a>{' '}
          (CC BY-SA 4.0){index < PHOTOS.length - 1 ? ', ' : ', Wikimedia Commons.'}
        </span>
      ))}
    </p>
  );
}
