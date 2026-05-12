export function CategoryCard(props) {
  return (
    <>
      <div className="w-[120px] border rounded-lg h-[100px] justify-items-center pt-8">
        {props.icon}

        <h3 className="text-sm font-medium text-gray-900 hover:text-black cursor-pointer pt-3">
          {props.title}
        </h3>
      </div>
    </>
  );
}
