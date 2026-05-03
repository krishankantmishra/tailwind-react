import LeftContent from "./LeftContent"
import RightContent from "./RightContent"


const Content = (props) => {
  return (
    <div className="flex items-center gap-5 py-2 px-14 h-screen ">
      <LeftContent />
      <RightContent user={props.userData} />
    </div>
  )
}

export default Content
