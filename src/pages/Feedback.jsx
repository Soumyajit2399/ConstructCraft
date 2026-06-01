import { useState } from "react";

function Feedback() {

  const [submitted, setSubmitted] =
    useState(false);

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-3xl mx-auto bg-white p-8 rounded-3xl shadow-lg">

        <h1 className="text-5xl font-bold mb-8">
          Feedback
        </h1>

        {!submitted ? (

          <>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border p-4 rounded-xl mb-4"
            />

            <input
              type="email"
              placeholder="Email"
              className="w-full border p-4 rounded-xl mb-4"
            />

            <textarea
              rows="5"
              placeholder="Your Feedback"
              className="w-full border p-4 rounded-xl mb-4"
            ></textarea>

            <button
              onClick={() =>
                setSubmitted(true)
              }
              className="bg-orange-500 text-white px-6 py-3 rounded-xl"
            >
              Submit Feedback
            </button>
          </>

        ) : (

          <div className="text-center">

            <h2 className="text-3xl font-bold text-green-600">
              Thank You!
            </h2>

            <p className="mt-4">
              Your feedback has been submitted.
            </p>

          </div>

        )}

      </div>

    </div>
  );
}

export default Feedback;