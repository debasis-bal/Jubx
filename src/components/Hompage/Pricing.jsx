import React from "react";
import kiran from "../../assets/images/kiran.png";
import { MoveRight, Phone, Percent, LaptopMinimalCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Pricing = () => {
  let navigate = useNavigate();

  const handleClick = (path) => {
    // Add your click event logic here
    // getAvailableFilters();

    navigate(path);
  };
  return (
    <div>
      <section class="text-gray-600 body-font">
        <div class="container px-5 py-24 mx-auto">
          <div class="text-center mb-20">
            <h1
              style={{
                fontFamily: "Playfair Display,sans-serif",
              }}
              class="sm:text-3xl text-2xl font-medium text-center title-font text-gray-900 mb-4"
            >
              Let Us Help You
            </h1>
            <p class="text-base leading-relaxed xl:w-2/4 lg:w-3/4 mx-auto">
              suggests that something long-awaited is almost within reach. It
              captures the excitement and anticipation of nearing a milestone, a
              dream, or a new beginning.
            </p>
          </div>
          <div class="flex flex-wrap lg:w-4/5 sm:mx-auto sm:mb-2 -mx-2">
            <div className="p-2 sm:w-1/2 w-full">
              <div className="bg-gray-100 rounded flex p-4 h-full items-center justify-between">
                <div className="flex items-center space-x-4">
                  <img
                    style={{
                      width: "50px",
                      height: "50px",
                      objectFit: "cover",
                      borderRadius: "50%",
                    }}
                    src={kiran}
                    alt="Profile"
                  />

                  <div className="flex flex-col">
                    <span className="title-font font-medium text-black">
                      Request An Interviewer
                    </span>
                    <span className="title-font font-medium">
                      Pricing Calculated Dynamically
                    </span>
                  </div>
                </div>

                <div> 
                  <MoveRight />
                </div>
              </div>
            </div>

            <div
              className="p-2 sm:w-1/2 w-full"
              onClick={() => handleClick("/pricing")}
            >
              <div className="bg-gray-100 rounded flex p-4 h-full items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div>
                    <Percent
                      style={{
                        color: "red",
                        fontWeight: "bold",
                        width: "40px",
                        height: "40px",
                      }}
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="title-font font-medium text-black">
                      Signup for free plan
                    </span>
                    <span className="title-font font-medium">
                      Pricing Calculated Dynamically
                    </span>
                  </div>
                </div>

                <div>
                  <MoveRight />
                </div>
              </div>
            </div>

            <div
              className="p-2 sm:w-1/2 w-full"
              onClick={() => handleClick("/contact-us")}
            >
              <div className="bg-gray-100 rounded flex p-4 h-full items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div>
                    <Phone
                      style={{
                        width: "30px",
                        height: "30px",
                      }}
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="title-font font-medium text-black">
                      Talk to our representative
                    </span>
                    <span className="title-font font-medium">
                      Recommended for custom needs
                    </span>
                  </div>
                </div>

                <div>
                  <MoveRight />
                </div>
              </div>
            </div>

            <div
              className="p-2 sm:w-1/2 w-full"
              onClick={() => handleClick("/book-demo")}
            >
              <div className="bg-gray-100 rounded flex p-4 h-full items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div>
                    <LaptopMinimalCheck
                      style={{
                        width: "40px",
                        height: "40px",
                      }}
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="title-font font-medium text-black">
                      Book a demo
                    </span>
                    <span className="title-font font-medium">
                      Recommended for enterprise needs
                    </span>
                  </div>
                </div>

                <div>
                  <MoveRight />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
