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
      q: "How do I schedule an interview ?",
      a: "Go to Jubs.in. Select the profile and rounds suitable to your candidate evaluation requirements. Add candidate and company details and click 'Schedule Interview.'.",
    },
    {
      q: "What services do you offer?",
      a: "We provide skilled candidates for various roles and offer outsourced interviewers to conduct professional and unbiased interviews on behalf of employers.",
    },
    {
      q: " How does the outsourcing of interviewers work?",
      a: "Our experienced interviewers are selected based on the job requirements. They conduct the interview process remotely or on-site, providing detailed feedback and assessments for each candidate.",
    },
    {
      q: "What types of candidates do you provide?",
      a:"We offer a pool of pre-screened candidates across various industries, including IT, finance, healthcare, marketing, and more.",
    },
    {
      q: "Can the interview process be customized?",
      a:"Yes, the interview process can be tailored to your company’s specific needs, including customized questions, evaluation criteria, and interview formats.",
    },
    {
      q: "Can I get a trial for On-demand interviews?",
      a:"Yes! Reach out to our sales team to avail trial credits.",
    },
  ];

  return (
    <section className="leading-relaxed max-w-screen-xl mt-12 mx-auto px-4 md:px-8">
      <div className="space-y-3 text-center">
        <h1  style={{
            fontFamily: "Playfair Display,sans-serif",
          }} className="text-3xl text-gray-800 font-semibold">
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
