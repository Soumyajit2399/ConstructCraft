function Contact() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-3xl mx-auto bg-white p-8 rounded-3xl shadow-lg">

        <h1 className="text-5xl font-bold mb-8">
          Contact Us
        </h1>

        <input
          type="text"
          placeholder="Name"
          className="w-full border p-4 rounded-xl mb-4"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-4 rounded-xl mb-4"
        />

        <textarea
          rows="5"
          placeholder="Message"
          className="w-full border p-4 rounded-xl mb-4"
        ></textarea>

        <button
          className="bg-orange-500 text-white px-6 py-3 rounded-xl"
        >
          Send Message
        </button>

      </div>

    </div>
  );
}

export default Contact;