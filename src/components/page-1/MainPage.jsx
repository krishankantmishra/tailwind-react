import Content from "./Content"
import Navbar from "./Navbar"

const MainPage = (props) => {
  return (
    <div className="h-full w-full ">
       <Navbar />
       <Content userData={props.userData} />
    </div>
  )
}

export default MainPage
