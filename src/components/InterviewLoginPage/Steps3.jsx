import React from "react";

function Step() {
  return (
    <div className="px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
      <div className="max-w-xl mb-10 md:mx-auto sm:text-center lg:max-w-2xl md:mb-12">
        <h2 className="max-w-lg mb-6 font-sans text-3xl font-bold leading-none tracking-tight text-gray-900 sm:text-4xl md:mx-auto">
          Your Career Starts Here!
        </h2>
        <p className="text-base text-gray-700 md:text-lg">
          Our platform makes job searching easy in three steps: Find jobs that
          match your skills, Apply through our simple portal, and Succeed in
          landing your dream role. Whether starting fresh or seeking a change,
          we’re here to guide you. Begin your career journey with us today!
        </p>
      </div>
      <div className="grid gap-8 row-gap-8 lg:grid-cols-3">
        <div className="sm:text-center">
          <div className="flex items-center justify-center w-50 h-50 mb-4 text-3xl font-extrabold rounded-full text-deep-purple-accent-400 bg-indigo-50 sm:mx-auto">
            1
          </div>
          <h6 className="mb-2 font-semibold leading-5">
            {" "}
            Find Opportunities That Match Your Skills
          </h6>
          <p className="max-w-md mb-3 text-sm text-gray-900 sm:mx-auto">
            Discover a wide range of job openings tailored to your expertise and
            interests. Use our advanced search tools to explore roles that align
            with your career goals and aspirations.
          </p>
          <a
            href="/"
            aria-label=""
            className="inline-flex items-center font-semibold transition-colors duration-200 text-deep-purple-accent-400 hover:text-deep-purple-800"
          >
            Learn more
          </a>
        </div>
        <div className="sm:text-center">
          <div className="flex items-center justify-center w-50 h-50 mb-4 text-3xl font-extrabold rounded-full text-deep-purple-accent-400 bg-indigo-50 sm:mx-auto">
            2
          </div>
          <h6 className="mb-2 font-semibold leading-5">Apply Effortlessly</h6>
          <p className="max-w-md mb-3 text-sm text-gray-900 sm:mx-auto">
            Our user-friendly portal makes it simple to submit applications and
            showcase your talent. Save time and stay organized while applying
            for multiple roles in just a few clicks.
          </p>
          <a
            href="/"
            aria-label=""
            className="inline-flex items-center font-semibold transition-colors duration-200 text-deep-purple-accent-400 hover:text-deep-purple-800"
          >
            Learn more
          </a>
        </div>
        <div className="sm:text-center">
          <div className="flex items-center justify-center w-50 h-50 mb-4 text-3xl font-extrabold rounded-full text-deep-purple-accent-400 bg-indigo-50 sm:mx-auto">
            3
          </div>
          <h6 className="mb-2 font-semibold leading-5">
            Succeed in Your Career Journey
          </h6>
          <p className="max-w-md mb-3 text-sm text-gray-900 sm:mx-auto">
            Take the next big step in your professional life. With personalized
            guidance and tools, we help you secure the job that’s right for you.
            Success is just around the corner!
          </p>
          <a
            href="/"
            aria-label=""
            className="inline-flex items-center font-semibold transition-colors duration-200 text-deep-purple-accent-400 hover:text-deep-purple-800"
          >
            Learn more
          </a>
        </div>
      </div>
    </div>
  );
}

export default Step;
