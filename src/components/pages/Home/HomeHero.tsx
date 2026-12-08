type HomeHeroProps = {
  title: string
  highlight: string
  subtitle: string
}

export default function HomeHero({ title, highlight, subtitle }: HomeHeroProps) {
  return (
    <section className="flex w-full flex-col items-center px-6 py-8 md:px-[200px]">
      <div className="flex w-full flex-col items-center gap-3 py-7 text-center">
        <h1 className="text-[32px] leading-[1.2] font-bold text-ink md:text-5xl md:leading-[57.6px]">
          {title} <span className="text-highlight">{highlight}</span>
        </h1>
        <p className="max-w-[544px] text-lg leading-7 text-slate">{subtitle}</p>
      </div>
    </section>
  )
}
