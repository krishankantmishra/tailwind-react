import CardContent from "./rightContent/CardContent"

const RightContent = (props) => {

  return (
    <div id = 'scroll' className="flex flex-nowrap rounded-4xl overflow-x-auto gap-6 w-3/4 h-full p-6 mb-5">
      {props.user.map(function(elem, idx){
        return <CardContent key= {idx} id={idx+1} img = {elem.img} 
        button ={elem.button}/>
      })}
    </div>
  )
}

export default RightContent
