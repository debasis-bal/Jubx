import React, { useContext, useState, useEffect } from "react";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { auth } from "../firebase.config";
import JubsContext from "../context/JUBSContext/JUBSContext";
import { PRIMARY_COLOR } from "../constant";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const Contact = () => {
  const context = useContext(JubsContext);

  const { registerLead } = context;

  const contactMethods = [
    {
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
            d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
          />
        </svg>
      ),
      contact: "Koramangala, Bengaluru, Bengaluru Urban, 560034",
      title: "Our office",
    },
    {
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
            d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
          />
        </svg>
      ),
      contact: "+91 98802 69695",
      title: "Phone",
    },
    {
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
            d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
          />
        </svg>
      ),
      contact: "support@jubs.in",
      title: "Email",
    },
  ];
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [errors, setErrors] = useState({});

  const handleData = (field, value) => {
    setFormData({ ...formData, [field]: value });
    setErrors({ ...errors, [field]: "" }); // Clear error when the user starts typing
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.toString().trim()) newErrors.name = "Name is required.";
    if (!formData.email.toString().trim())
      newErrors.email = "Email is required.";
    if (!formData.phone.toString().trim())
      newErrors.phone = "Phone is required.";

    return newErrors;
  };

  const onSignup = () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      onCaptchVerify();
      const appVerifier = window.recaptchaVerifier;

      const formatPh = "+91" + formData.phone.toString();
      console.log(formatPh);

      signInWithPhoneNumber(auth, formatPh, appVerifier)
        .then((confirmationResult) => {
          window.confirmationResult = confirmationResult;
          setShowOTP(true);
          toast.success("OTP has been sent the given phone!");
        })
        .catch((error) => {
          console.log(error);
        });
      // Proceed with form submission or next steps
    }
  };

  const handleClick = async (data) => {
    try {
      await registerLead({
        name: data.name,
        email: data.email,
        phone: data.phone,
        uid: JSON.parse(localStorage.getItem("me"))
          ? JSON.parse(localStorage.getItem("me")).id
          : 0,
        message: "",
      });
    } catch (error) {
      console.error(error);
    }
  };

  const [otp, setOtp] = useState("");
  const [showOTP, setShowOTP] = useState(false);
  const [user, setUser] = useState(null);

  function onCaptchVerify() {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(
        "recaptcha-container",
        {
          size: "invisible",
          callback: (response) => {
            // onSignup();
          },
          "expired-callback": () => {},
        },
        auth
      );
    }
  }

  function onOTPVerify(otp) {
    console.log(otp);

    window.confirmationResult
      .confirm(otp)
      .then(async (res) => {
        console.log(res);
        setUser(res.user);
        handleClick(formData);
        // toast.success("Your callback request has been sent successfully");
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
        });
        setOtp("");
        setShowOTP(false);
      })
      .catch((err) => {
        console.log(err);
        toast.error("OTP invalid!");
      });
  }

  return (
    <div>
      <main className="py-14">
        <div className="max-w-screen-xl mx-auto px-4 text-gray-600 md:px-8">
          <div className="max-w-xl space-y-3">
            <h3 className="text-blue-600 font-semibold">Contact</h3>
            <p className="text-gray-800 text-3xl font-semibold sm:text-4xl">
              Let us know how we can help
            </p>
            <p>
              We’re here to help and answer any question you might have, We look
              forward to hearing from you .
            </p>
          </div>
          <div>
            <ul className="mt-12 flex flex-wrap gap-x-12 gap-y-6 items-center lg:gap-x-24">
              {contactMethods.map((item, idx) => (
                <li key={idx}>
                  <h4 className="text-gray-800 text-lg font-medium">
                    {item.title}
                  </h4>
                  <div className="mt-3 flex items-center gap-x-3">
                    <div className="flex-none text-gray-400">{item.icon}</div>
                    <p>{item.contact}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
      <main className="relative py-28 bg-gray-900">
        <ToastContainer position="top-center" />

        <div
          id="recaptcha-container"
          //  className="bg-white h-[650px] sticky py-12 lg:flex lg:justify-center"
        ></div>
        <div className="relative z-10 max-w-screen-xl mx-auto text-gray-600 sm:px-4 md:px-8">
          <div className="max-w-lg space-y-3 px-4 sm:mx-auto sm:text-center sm:px-0">
            <h3 className="text-blue-400 font-semibold">Contact</h3>
            <p className="text-white text-3xl font-semibold sm:text-4xl">
              Get in touch
            </p>
            <p className="text-gray-300">
              We’d love to hear from you! Please fill out the form bellow.
            </p>
          </div>
          <div className="mt-12 mx-auto px-4 p-8 bg-white sm:max-w-lg sm:px-8 sm:rounded-xl">
            <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
              <div>
                <label className="font-medium">Full name</label>
                <input
                  value={formData.name}
                  onChange={(e) => handleData("name", e.target.value)}
                  type="text"
                  required
                  className="w-full mt-2 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-gray-800 shadow-sm rounded-lg"
                />
              </div>
              <div>
                <label className="font-medium">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleData("email", e.target.value)}
                  required
                  className="w-full mt-2 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-gray-800 shadow-sm rounded-lg"
                />
              </div>

              <div className="sm:col-span-2 mt-4">
                <label
                  htmlFor="phone"
                  className="font-medium"
                >
                  Phone
                </label>
                <div className="mt-2.5">
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => handleData("phone", e.target.value)}
                    placeholder="Enter your phone (10 digits)"
                    className="w-full mt-2 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-gray-800 shadow-sm rounded-lg"
                    />
                </div>
                {errors.phone && (
                  <div className="text-red-500 text-sm mt-1">
                    {errors.phone}
                  </div>
                )}
              </div>
              {showOTP ? (
                <div
                  style={{
                    width: "100%",
                    // border: "1px solid #ccc",
                    padding: 10,
                    flex: 1,
                    borderRadius: 10,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                    }}
                  >
                    <label
                      style={{
                        marginBottom: "10px",
                        flex: 1,
                        fontSize: 14,
                      }}
                    >
                      OTP
                    </label>
                  </div>
                  <input
                    type="number"
                    required
                    value={otp}
                    // onChange={(e) => handleData("message", e)}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="6 digts OTP"
                    className="w-full pr-3 py-2 text-gray-500 bg-transparent border-none outline-none focus:outline-none focus:border-none shadow-sm"
                    style={{
                      border: "none", // Remove any default border
                      outline: "none", // Remove any default outline
                      boxShadow: "none",
                      backgroundColor: "#F7F7F7",
                    }}
                  />
                  {errors.otp && (
                    <div style={{ color: "red", marginTop: "5px" }}>
                      {errors.otp}
                    </div>
                  )}
                </div>
              ) : null}

              <div>
                <label className="font-medium">Message</label>
                <textarea
                  required
                  className="w-full mt-2 h-36 px-3 py-2 resize-none appearance-none bg-transparent outline-none border focus:border-gray-800 shadow-sm rounded-lg"
                ></textarea>
              </div>
              {showOTP ? (
                <div
                  style={{
                    backgroundColor: PRIMARY_COLOR,
                    marginTop: 20,
                    marginBottom: 20,
                    marginLeft: 10,
                    marginRight: 10,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                  onClick={() => onOTPVerify(otp)}
                  className="flex items-center justify-center gap-x-1 py-2 px-4 text-white font-medium  border-2 border-white  rounded-md md:inline-flex"
                >
                  Verify and submit
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    s
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="w-5 h-5"
                  >
                    <path
                      fillRule="evenodd"
                      d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              ) : (
                <div
                  style={{
                    backgroundColor: PRIMARY_COLOR,
                    marginTop: 20,
                    marginBottom: 20,
                    marginLeft: 10,
                    marginRight: 10,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                  onClick={() => onSignup()}
                  className="flex items-center justify-center gap-x-1 py-2 px-4 text-white font-medium  border-2 border-white  rounded-md md:inline-flex"
                >
                  Verify phone
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    s
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="w-5 h-5"
                  >
                    <path
                      fillRule="evenodd"
                      d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              )}
            </form>
          </div>
        </div>
        <div
          className="absolute inset-0 blur-[118px] max-w-lg h-[800px] mx-auto sm:max-w-3xl sm:h-[400px]"
          style={{
            background:
              "linear-gradient(106.89deg, rgba(192, 132, 252, 0.11) 15.73%, rgba(14, 165, 233, 0.41) 15.74%, rgba(232, 121, 249, 0.26) 56.49%, rgba(79, 70, 229, 0.4) 115.91%)",
          }}
        ></div>
      </main>
    </div>
  );
};

export default Contact;
