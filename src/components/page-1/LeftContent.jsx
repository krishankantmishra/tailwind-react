import ArrowTxt from "./hero/ArrowTxt"
import HeroText from "./hero/HeroText"

const LeftContent = () => {
  return (
    <div className="flex flex-col justify-between w-1/3 h-full py-4 px-6 ">
      <HeroText />
      <ArrowTxt />
    </div>
  )
}

export default LeftContent
