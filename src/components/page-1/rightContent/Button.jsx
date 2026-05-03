import { MoveRight } from "lucide-react"


const Button = (props) => {
  return (
    <div className="flex items-center justify-between">
      <button className="bg-blue-500 px-4 py-2 text-white font-semibold rounded-full hover:bg-blue-600 cursor-pointer">
        {props.button}
      </button>
      <span>
        <button className="bg-blue-500 px-4 py-2 text-white font-semibold rounded-full hover:bg-blue-600 cursor-pointer">
          <MoveRight />
        </button>
      </span>
    </div>
  );
};

export default Button;
