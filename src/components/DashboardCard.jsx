import React from "react";

export function DashboardCard(props) {
  return (
    <div>
      <div className="w-[210px] border rounded-lg h-[150px] justify-items-center pt-8 ml-10">
        <div className="text-4xl">{props.icon}</div>
        <h3 className="text-[32px] font-bold text-gray-900 hover:text-black cursor-pointer pt-3 font-[inter]">
          {props.title}
        </h3>
        <p className="font-[poppins] text-base font-normal">{props.content}</p>
      </div>
    </div>
  );
}
