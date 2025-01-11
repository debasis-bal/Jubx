import React from "react";

const Stats = () => {
  return (
    <div>
      <div className="bg-white  ">
        <div className=" ">
          <dl className="grid grid-cols-1   text-center lg:grid-cols-3">
            <div className=" py-24 flex   flex-col gap-y-4 bg-[#e1dcea]">
              <dt className="text-base/7  text-gray-600">
                of candidates recommends for intervue for next round
              </dt>
              <dd className="order-first text-3xl font-semibold tracking-tight text-gray-900 sm:text-7xl">
                87%
              </dd>
            </div>
            <div className="py-24  flex   flex-col   bg-[#ddcff7]">
              <dt className="text-base/7  text-gray-600">
                of Interviewers love using platform for conducting Real-Estate
                interviews
              </dt>
              <dd className="order-first text-3xl font-semibold tracking-tight text-gray-900 sm:text-7xl">
                95%
              </dd>
            </div>
            <div className="py-24  flex   flex-col   bg-[#e1dcea]">
              <dt className="text-base/7  text-gray-600">
                of our customers say we have matched or surpassed their hiring
                bar
              </dt>
              <dd className="order-first text-3xl font-semibold tracking-tight text-gray-900 sm:text-7xl">
                85%
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
};

export default Stats;
