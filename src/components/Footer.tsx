import { useCallback, useState } from 'react'

const shareIcon = (
  <svg
    className="h-[18px] w-[18px] shrink-0 text-stone-900"
    role="presentation"
    aria-hidden="true"
    viewBox="0 0 24 24"
  >
    <path
      fill="currentColor"
      d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.27.81 2.09.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z"
    />
  </svg>
)

const Footer = () => {
  const [shareState, setShareState] = useState<'idle' | 'copied'>('idle')

  const socialLinks = [
    {
      label: 'GitHub',
      href: 'https://github.com/EA70',
      icon: (
        <svg
          className="h-[18px] w-[18px] shrink-0"
          role="presentation"
          aria-hidden="true"
        >
          <use href="/icons.svg#github-icon"></use>
        </svg>
      ),
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/elie-mando-110a11108/',
      icon: (
        <svg
          className="h-[18px] w-[18px] shrink-0 text-stone-900"
          role="presentation"
          aria-hidden="true"
          viewBox="0 0 24 24"
        >
          <path
            fill="currentColor"
            d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.554v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
          />
        </svg>
      ),
    },
    {
      label: 'Gmail',
      href: 'mailto:eliekoyabanda@gmail.com',
      icon: (
        <svg
          className="h-[18px] w-[18px] shrink-0 text-stone-900"
          role="presentation"
          aria-hidden="true"
          viewBox="0 0 24 24"
        >
          <path
            fill="currentColor"
            d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 2v.01L12 13 4 6.01V6h16zm-8 7.99L4 8.5V18h16V8.5l-8 7.49z"
          />
        </svg>
      ),
    },
  ] as const

  const handleShare = useCallback(async () => {
    const url = window.location.href
    const title = document.title || 'Mando Elie'
    const text = 'Découvrez mon portfolio.'

    if (navigator.share) {
      try {
        await navigator.share({ title, text, url })
        return
      } catch (err) {
        const e = err as Error
        if (e.name === 'AbortError') return
      }
    }

    try {
      await navigator.clipboard.writeText(url)
      setShareState('copied')
      window.setTimeout(() => setShareState('idle'), 2200)
    } catch {
      window.prompt('Copiez le lien :', url)
    }
  }, [])

  const linkClassName =
    'inline-flex items-center gap-1 rounded-md border border-stone-200 bg-white px-2 py-1.5 text-[0.7rem] font-normal leading-none text-stone-900 shadow-sm transition hover:border-[#1e3a5f]/35 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e3a5f] sm:gap-2 sm:rounded-lg sm:px-4 sm:py-2 sm:text-sm [&_svg]:h-4 [&_svg]:w-4 sm:[&_svg]:h-[18px] sm:[&_svg]:w-[18px]'

  return (
    <footer
      className="relative z-10 mt-auto w-full shrink-0 border-t border-stone-200/90 bg-stone-100/95 px-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-[2px] sm:px-4 sm:pb-8 sm:pt-5"
      aria-label="Réseaux sociaux et partage"
    >
      <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-1 p-0 sm:gap-2">
        {socialLinks.map(({ label, href, icon }) => (
          <li key={label}>
            <a
              href={href}
              target={href.startsWith('mailto:') ? undefined : '_blank'}
              rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
              className={linkClassName}
            >
              {icon}
              {label}
            </a>
          </li>
        ))}
        <li>
          <button
            type="button"
            onClick={handleShare}
            className={`${linkClassName} cursor-pointer`}
            aria-label={
              shareState === 'copied'
                ? 'Lien copié dans le presse-papiers'
                : 'Partager cette page'
            }
          >
            {shareIcon}
            {shareState === 'copied' ? 'Lien copié' : 'Partager'}
          </button>
        </li>
      </ul>
    </footer>
  )
}

export default Footer
