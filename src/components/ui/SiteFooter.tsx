import { site } from '@/data/site'

export default function SiteFooter() {
  return (
    <footer className="flex w-full justify-center px-6 py-10">
      <p className="text-center text-sm leading-5 text-label">
        {site.footer.createdBy}{' '}
        <a
          href={site.footer.authorUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="cursor-pointer font-bold"
        >
          {site.footer.author}
        </a>{' '}
        {site.footer.copyright}
      </p>
    </footer>
  )
}
