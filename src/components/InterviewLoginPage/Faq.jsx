import { useRef, useState } from "react";

const FaqsCard = (props) => {
  const answerElRef = useRef();
  const [state, setState] = useState(false);
  const [answerH, setAnswerH] = useState("0px");
  const { faqsList, idx } = props;

  const handleOpenAnswer = () => {
    const answerElH = answerElRef.current.childNodes[0].offsetHeight;
    setState(!state);
    setAnswerH(`${answerElH + 20}px`);
  };

  return (
    <div
      className="space-y-3 mt-5 overflow-hidden border-b"
      key={idx}
      onClick={handleOpenAnswer}
    >
      <h4 className="cursor-pointer pb-5 flex items-center justify-between text-lg text-gray-700 font-medium">
        {faqsList.q}
        {state ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-gray-500 ml-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M20 12H4"
            />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-gray-500 ml-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
        )}
      </h4>
      <div
        ref={answerElRef}
        className="duration-300"
        style={state ? { height: answerH } : { height: "0px" }}
      >
        <div>
          <p className="text-gray-500">{faqsList.a}</p>
        </div>
      </div>
    </div>
  );
};

const FAQs = () => {
  const faqsList = [
    {
      q: "What does JUBS do ?",
      a:"We are an on-demand JUBS platform that allows companies to outsource their interview process to us. We connect candidates with skilled interview engineers, like you, who conduct interviews based on their availability. Once the interview is completed, companies receive detailed insights to determine if the candidate is suitable for the position. Meanwhile, interview engineers earn money for every interview they conduct"
    },
    {
      q: "Can I interview for multiple profiles?",
      a:"Yes, if you have expertise in multiple domains, you can conduct interviews for various profiles and earn money. To get started, you'll need to apply and go through our approval process",
    },
    {
      q: " How does the outsourcing of interviewers work?",
      a: "Our experienced interviewers are selected based on the job requirements. They conduct the interview process remotely or on-site, providing detailed feedback and assessments for each candidate.",
    },
    {
      q: "Can I choose my own time for taking interviews?",
      a:"Yes, you can choose your availability, and we will only send you interviews as per your chosen timings."
    },
    {
      q: "Will there be a mentor to guide me around the platform?",
      a:"Yes, you'll be assigned a mentor to help you navigate the platform. Our platform is designed to be user-friendly and easy to use"
    },
    {
      q: "How many interviews can we take in a day?",
      a:"You can take around 3-4 interviews in a day, depending on your availability.",
    },
    {
      q: "How can I get more interviews?",
      a:"All interview engineers are required to adhere to our community guidelines to maintain a strong rating on our platform. Key guidelines include building a complete profile by uploading your photograph and designation, as well as keeping your camera on during interviews."
    },
    {
      q: "Can I do more than just an interview??",
      a:"Yes, as an interview engineer, you can expand your services to include mock interviews, one-on-one consultations, and more to increase your earnings. A well-built profile and high rating will attract more requests and opportunities."
    },
  ];

  return (
    <section className="leading-relaxed max-w-screen-xl mt-12 mx-auto px-4 md:px-8">
      <div className="space-y-3 text-center">
        <h1 className="text-3xl text-gray-800 font-semibold">
          Frequently Asked Questions
        </h1>
        <p className="text-gray-600 max-w-lg mx-auto text-lg">
          Answered all frequently asked questions, Still confused? feel free to
          contact us.
        </p>
      </div>
      <div className="mt-14 max-w-2xl mx-auto">
        {faqsList.map((item, idx) => (
          <FaqsCard key={idx} idx={idx} faqsList={item} />
        ))}
      </div>
    </section>
  );
};

export default FAQs;
