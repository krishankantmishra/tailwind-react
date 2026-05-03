import RightCardContent from "./RightCardContent"

const CardContent = (props) => {
  return (
      <div className="w-80 shrink-0 h-full rounded-4xl relative overflow-hidden">
          <img className="h-full object-cover w-full" src={props.img} alt="" />
          <RightCardContent 
          id = {props.id} 
          button ={props.button}/>  
      </div>
  )
}

export default CardContent
