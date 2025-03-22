import React, { useState } from "react";
import { MoveRight, Send, Mail } from "lucide-react";

const HelpCenter = () => {
  const [searchFaqs, setSearchFaqs] = useState("");

  const faqData = [
    {
      question: "How do I reset my password?",
      answer:
        "To reset your password, click on 'Forgot Password' on the login page and follow the instructions sent to your email.",
    },
    {
      question: "Where can I find my account settings?",
      answer:
        "Account settings can be accessed by clicking your profile icon in the top right corner and selecting 'Settings'.",
    },
    {
      question: "How do I contact support?",
      answer:
        "You can contact support through the 'Contact Us' form below or email us at support@jubs.in.",
    },
    {
      question: "How can I deactivate my Jubs account?",
      answer:
        "In case you are not looking for a job right now, you can deactivate your Jubs account. This will stop all emails from Naukri. We will reactivate your account only when you login again on Naukri.com.",
    },
    {
      question: "How do I update my resume?",
      answer:
        "You can update your resume by going to your profile page and clicking the 'Upload Resume' button.",
    },
    {
      question: "Can I apply for multiple jobs at once?",
      answer:
        "Yes, you can apply for multiple jobs simultaneously by selecting the jobs and clicking on 'Apply Now'.",
    },
    {
      question: "How do I change my email address?",
      answer:
        "To change your email address, go to 'Account Settings' and update your registered email.",
    },
    {
      question: "What should I do if I forget my username?",
      answer:
        "Your username is usually your registered email. If you still can't access your account, use the 'Forgot Password' option.",
    },
    {
      question: "How can I set job alerts?",
      answer:
        "You can set job alerts by going to 'Job Alerts' in your profile and specifying your preferences.",
    },
    {
      question: "Is my personal information secure?",
      answer:
        "Yes, we use advanced encryption and security measures to protect your personal data.",
    },
    {
      question: "How do I delete my account permanently?",
      answer:
        "To delete your account permanently, visit 'Account Settings' and click on 'Delete Account'. Note that this action is irreversible.",
    },
  ];

  const filteredFAQs = faqData.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchFaqs.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchFaqs.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 ">
      <div className="bg-gradient-to-r from-blue-500 to-blue-700 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Welcome to Our Help Center
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            Get quick answers to your questions or reach out to our dedicated
            support team
          </p>
        </div>
      </div>

      <div className="py-12 px-4 sm:px-6 lg:px-8 ">
        <div className="bg-white rounded-xl shadow-lg p-8 mb-16 ">
          <h2 className="text-3xl font-bold text-gray-500 text-center mb-4">
            Report a Problem/Need Assistance
          </h2>
          <div className="grid lg:grid-cols-2 gap-12 bg-white p-8 rounded-lg">
            <div className="bg-gradient-to-r from-blue-900 to-blue-700 p-8 rounded-lg shadow-lg text-white ">
              <h3 className="text-lg text-gray-200 mb-2">Email</h3>
              <h3 className="text-3xl font-bold mb-4">Instant Support</h3>
              <p className="text-gray-200 mb-6">
                We’re here to help and answer any question you might have. Feel
                free to reach out!
              </p>

              <div className="space-y-4">
                <div className="flex items-center justify-between bg-white bg-opacity-20 p-4 rounded-lg shadow-md">
                  <div className="flex items-center space-x-4">
                    <div className="bg-blue-500 p-3 rounded-full">
                      {" "}
                      <Mail />
                    </div>

                    <span className="text-lg font-medium">support@jubs.in</span>
                  </div>
                  <button>
                    {" "}
                    <MoveRight className="text-white" />
                  </button>
                </div>
              </div>

              <button className="mt-6 flex items-center justify-center space-x-2 bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-blue-200 transition">
                {" "}
                <span>Help & Support</span>
                <MoveRight className="text-blue-700" />
              </button>
            </div>

            <div className="bg-gradient-to-l from-blue-900 to-blue-700 p-8 rounded-lg shadow-lg text-white">
              <h3 className="text-lg text-gray-200 mb-2">Chat</h3>
              <h3 className="text-3xl font-bold mb-4">Quick Solution</h3>
              <p className="text-gray-200 mb-6">
                Need help? Our support team is available 24/7 to assist you.
                Start a chat now!
              </p>

              <div className="space-y-4">
                <div className="flex items-center justify-between bg-white bg-opacity-20 p-4 rounded-lg shadow-md">
                  <div className="flex items-center space-x-4">
                    <div className="bg-blue-500 p-3 rounded-full">
                      {" "}
                      <Send />
                    </div>

                    <span className="text-lg font-medium">Chat with us</span>
                  </div>
                  <button>
                    {" "}
                    <MoveRight className="text-white" />
                  </button>
                </div>
              </div>

              <button className="mt-6 flex items-center justify-center space-x-2 bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-blue-200 transition">
                <span>Chat Now</span>
                <MoveRight className="text-blue-700" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto">
        <div className="space-y-6 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="mb-12 max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for help..."
                className="w-full px-4 py-3 rounded-full border-2 border-gray-200 focus:outline-none focus:border-blue-500 shadow-sm"
                value={searchFaqs}
                onChange={(e) => setSearchFaqs(e.target.value)}
              />
              <svg
                className="absolute right-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {filteredFAQs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {faq.question}
                </h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
            {filteredFAQs.length === 0 && (
              <p className="text-gray-600 text-center col-span-2">
                No results found. Try a different search term.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;
