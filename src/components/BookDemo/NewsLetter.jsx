import { PRIMARY_COLOR } from "../../constant";

const NewsLetter = () => {
  return (
    <section className="py-14 max-w-7xl mx-auto">
      <div
        style={{
          backgroundColor: PRIMARY_COLOR,
        }}
        className="relative overflow-hidden mx-4 px-4 py-14 rounded-2xl md:px-8 md:mx-8"
      >
        <div className="relative z-10 max-w-xl mx-auto sm:text-center">
          <div className="space-y-3">
            <h3 className="text-3xl text-white font-bold">
              Subscribe to our newsletter
            </h3>
            <p className="text-blue-100 leading-relaxed">
              Stay up to date with the roadmap progress, announcements and
              exclusive discounts feel free to sign up with your email.
            </p>
          </div>
          <div className="mt-6">
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center justify-center bg-white rounded-lg p-1 sm:max-w-md sm:mx-auto"
            >
              <div className="relative w-full ">
                <svg
                  className="w-6 h-6 text-gray-400 absolute left-3 inset-y-0 my-auto"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                  />
                </svg>
                <input
                  type="email"
                  required
                  placeholder="Your email"
                  className="w-full pl-12 pr-3 py-2 text-gray-500 bg-white border-none outline-none focus:outline-none focus:border-none shadow-sm"
                  style={{
                    border: "none", // Remove any default border
                    outline: "none", // Remove any default outline
                    boxShadow: "none",
                  }}
                />
              </div>

              <button className="p-2 px-3 rounded-lg font-medium text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 duration-150 outline-none shadow-md focus:shadow-none sm:px-4">
                Subscribe
              </button>
            </form>
            <p className="mt-3 max-w-lg text-[15px] text-blue-100 sm:mx-auto">
              No spam ever, we are care about the protection of your data. Read
              our{" "}
              <a className="underline" href="javascript:void(0)">
                {" "}
                Privacy Policy{" "}
              </a>
            </p>
          </div>
        </div>
        <div className="absolute inset-0 w-full h-full"></div>
      </div>
    </section>
  );
};
export default NewsLetter;
