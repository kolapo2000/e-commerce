export function ProductPage(props) {
  return (
    <div className="relative rounded-xl overflow-hidden bg-black">
      <img
        src={props.image}
        alt=""
        className="w-[full] h-[full]"
      />

      <div className="absolute inset-0 bg-black/40 p-5 flex flex-col justify-end">
        <h2 className="text-white text-xl font-semibold">{props.title}</h2>

        <p className="text-gray-300 text-sm mt-1">{props.description}</p>

        <button className="text-white text-sm mt-3 underline">
          {props.button}
        </button>
      </div>
    </div>
  );
}
