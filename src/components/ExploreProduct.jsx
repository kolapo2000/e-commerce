import { FaRegHeart } from "react-icons/fa";
import { GrFormView } from "react-icons/gr";
export function ExploreProduct(props) {
  return (
    <div className="bg-gray-100 p-4 rounded-lg relative group">
      <div className="absolute top-3 right-3 flex flex-col gap-2">
        <button className="bg-white p-2 rounded-full shadow"> <FaRegHeart /></button>
        <button className="bg-white p-2 rounded-full shadow">  <GrFormView /></button>
      </div>

      <div className="flex justify-center items-center h-40">
        <img src={props.image} alt="" className="h-full object-contain" />
      </div>

      <h3 className="mt-3 text-sm font-medium text-gray-800">{props.title}</h3>

      <div className="flex gap-2 mt-1">
        <span className="text-red-500 font-semibold">${props.price}</span>
      </div>

      <div className="flex items-center mt-1 gap-1">
        <span className="text-yellow-400">{"⭐".repeat(props.rating)}</span>
        <span className="text-gray-500 text-sm">({props.reviews})</span>
      </div>
    </div>
  );
}
