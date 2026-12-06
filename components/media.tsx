type PhoneProps = { src: string; alt: string; caption?: string; tone?: 'dark' }

// `src` names a screenshot captured in both appearances, without the suffix:
// `/media/ios-sleep` is `/media/ios-sleep-light.png` and `/media/ios-sleep-dark.png`.
// Both render and app/global.css shows the one matching the docs theme; the always-dark
// home page passes tone="dark".
export function PhoneFrame({ src, alt, caption, tone }: PhoneProps) {
  const shot = (look: 'light' | 'dark') => (
    <img
      className={tone ? undefined : `shot-${look}`}
      src={`${src}-${look}.png`}
      alt={alt}
      width={552}
      height={1200}
      loading="lazy"
    />
  )
  return (
    <figure className="phone-figure">
      <div className="phone-frame">
        {tone ? (
          shot(tone)
        ) : (
          <>
            {shot('light')}
            {shot('dark')}
          </>
        )}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
