import Button from "./Button"

const RightCardContent = (props) => {
  return (
    <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-between p-6"> 
                <h2 className="bg-white h-10 w-10 text-xl font-semibold rounded-full flex justify-center items-center">{props.id}</h2>
                <div className="p-4 ">
                    <p className="text-white text-lg leading-normal mb-10">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cupiditate earum, impedit laborum officia accusamus eum eius debitis sequi quam libero.</p>
                    <Button button={props.button}/>
                </div>
            </div>
  )
}

export default RightCardContent
