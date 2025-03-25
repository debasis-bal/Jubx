import React from "react";
const Pricing = () => {
  const plan = {
    name: "Free plan",
    desc: "Get started with our Free Plan, valid for one week! Perfect for exploring the platform, posting jobs, or finding opportunities in the real estate sector at no cost.",
    price: 0,
    isMostPop: true,
    features: [
      "Streamlined job postings",
      "Advanced search filters for candidates and recruiters",
      "Easy scalability for growing businesses",
      "Mobile-friendly platform",
      "Secure and confidential data handling",
      "Dedicated support for your queries",
    ],
  };

  const features = [
    {
      name: "Scalable",
      desc: "Our platform grows with your needs, whether you're Interviewer or Job seeker",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-6 h-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15"
          />
        </svg>
      ),
    },
    {
      name: "Flexible",
      desc: "Customizable solutions for job seekers and recruiters in the real estate industry.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-6 h-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6.429 9.75L2.25 12l4.179 2.25m0-4.5l5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L21.75 12l-4.179 2.25m0 0l4.179 2.25L12 21.75 2.25 16.5l4.179-2.25m11.142 0l-5.571 3-5.571-3"
          />
        </svg>
      ),
    },
    {
      name: "Smooth",
      desc: "An intuitive platform for effortlessly posting or finding real estate job opportunities.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-6 h-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
          />
        </svg>
      ),
    },
    {
      name: "Secure",
      desc: "Your data is protected with robust security measures, ensuring a safe and reliable experience.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-6 h-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
          />
        </svg>
      ),
    },
  ];

  const plans = [
    {
      name: "Enterprise",
      desc: "Ideal for large real estate firms or agencies, the Enterprise Plan offers advanced features for managing multiple job listings and accessing top-tier candidates.",
      price: 999,
      isMostPop: true,
      features: [
        "Premium job posting options",
        "Enhanced candidate filters",
        "Priority support",
        "Detailed analytics and reporting",
        "Scalable to your business needs",
      ],
    },
    {
      name: "Startup",
      desc: "Perfect for small agencies or individuals starting out in the real estate industry, the Startup Plan covers all the essentials.",
      price: 499,
      isMostPop: false,
      features: [
        "Basic job posting options",
        "Standard candidate filters",
        "Easy-to-use dashboard",
        "Flexible for growing businesses",
      ],
    },
  ];

  return (
    <>
      {/* <section className="relative py-14">
        <div className="max-w-screen-xl mx-auto text-gray-600 md:px-8">
          <div className="relative max-w-xl space-y-3 px-4 md:px-0">
            <h3 className="text-blue-600 font-semibold">For job seeker</h3>
            <p className="text-gray-800 text-3xl font-semibold sm:text-4xl">
              Pay as you grow
            </p>
            <div className="max-w-xl">
              <p>
                Affordable and transparent pricing tailored to help you find or
                post real estate jobs with ease.
              </p>
            </div>
          </div>
          <div className="mt-16 justify-between gap-8 md:flex">
            <ul className="flex-1 max-w-md space-y-10 px-4 md:px-0">
              {features.map((item, idx) => (
                <li key={idx} className="flex gap-x-3">
                  <div className="flex-none w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-lg text-gray-800 font-medium">
                      {item.name}
                    </h4>
                    <p className="text-gray-600 mt-2 md:text-sm">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="flex-1 flex flex-col border-y mt-6 md:max-w-xl md:rounded-xl md:border md:border-x-none md:shadow-lg md:mt-0">
              <div className="p-4 py-8 border-b md:p-8">
                <div className="justify-between flex">
                  <div className="max-w-xs">
                    <span className="text-2xl text-gray-800 font-semibold sm:text-3xl">
                      {plan.name}
                    </span>
                    <p className="mt-3 sm:text-sm">{plan.desc}</p>
                  </div>
                  <div className="flex-none text-gray-800 text-2xl font-semibold sm:text-3xl">
                    ₹{plan.price}{" "}
                    <span className="text-xl text-gray-600 font-normal">
                      /week
                    </span>
                  </div>
                </div>
                <button className="mt-4 px-3 py-3 rounded-lg w-full font-semibold text-sm duration-150 text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700">
                  Activate free plan
                </button>
              </div>
              <ul className="p-4 space-y-3 sm:grid sm:grid-cols-2 md:block md:p-8 lg:grid">
                <div className="pb-2 col-span-2 text-gray-800 font-medium">
                  <p>Features</p>
                </div>
                {plan.features.map((featureItem, idx) => (
                  <li key={idx} className="flex items-center gap-5">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-blue-600"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clip-rule="evenodd"
                      ></path>
                    </svg>
                    {featureItem}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section> */}

      <section className="relative py-14 bg-gray-900">
        <div
          className="absolute inset-0 blur-[118px] max-w-lg h-[800px] mx-auto sm:max-w-3xl sm:h-[400px]"
          style={{
            background:
              "linear-gradient(106.89deg, rgba(192, 132, 252, 0.11) 15.73%, rgba(14, 165, 233, 0.41) 15.74%, rgba(232, 121, 249, 0.26) 56.49%, rgba(79, 70, 229, 0.4) 115.91%)",
          }}
        ></div>
        <div className="relative max-w-screen-xl mx-auto text-gray-300 sm:px-4 md:px-8">
          <div className="max-w-xl mx-auto space-y-3 px-4 sm:text-center sm:px-0">
            <h3 className="text-blue-400 font-semibold">For recruiters</h3>
            <p className="text-white text-3xl font-semibold sm:text-4xl">
              Pay as you grow
            </p>
            <div className="max-w-xl">
              <p>
                Scale your hiring or job search effortlessly. Our flexible
                pricing adapts to your needs, letting you expand as your real
                estate career or business grows.
              </p>
            </div>
          </div>
          <div className="mt-16 justify-center sm:flex">
            {plans.map((item, idx) => (
              <div
                key={idx}
                className={`relative flex-1 flex items-stretch flex-col mt-6 border-2 sm:mt-0 sm:rounded-xl sm:max-w-md ${
                  item.isMostPop
                    ? "bg-gray-900 border-blue-400 border-x-0 sm:border-x-2"
                    : "border-transparent"
                }`}
              >
                <div className="p-4 py-8 space-y-4 border-b border-gray-700 md:p-8">
                  <span className="text-gray-200 font-medium">{item.name}</span>
                  <div className="text-blue-400 text-3xl font-semibold">
                  ₹{item.price}{" "}
                    <span className="text-xl font-normal">/month</span>
                  </div>
                  <p className="text-gray-400">{item.desc}</p>
                  <button className="px-3 py-3 rounded-lg w-full font-semibold text-sm duration-150 text-white bg-blue-500 hover:bg-blue-600 active:bg-blue-700">
                    Get Started
                  </button>
                </div>
                <ul className="p-4 py-8 space-y-3 md:p-8">
                  {item.features.map((featureItem, idx) => (
                    <li key={idx} className="flex items-center gap-5">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className={`h-5 w-5 ${
                          item.isMostPop ? "text-cyan-600" : ""
                        }`}
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fill-rule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clip-rule="evenodd"
                        ></path>
                      </svg>
                      {featureItem}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
export default Pricing;
