import kommitLogo from '@/assets/F1/kommit-logo.png'
import { site } from '@/data/site'

export default function Logo() {
  return (
    <div className="flex items-center gap-[3px]">
      <div className="inline-grid shrink-0 place-items-start">
        <div className="col-1 row-1 mt-[4.34px] ml-[7.08px] h-[19.516px] w-[20.479px] bg-white" />
        <img alt="" src={kommitLogo} className="col-1 row-1 h-[28.671px] w-[35.128px] object-cover" />
      </div>
      <span className="text-xl leading-7 font-bold tracking-[-0.5px] whitespace-nowrap text-ink-logo">
        {site.brand}
      </span>
    </div>
  )
}
