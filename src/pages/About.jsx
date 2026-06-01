function About() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-5xl mx-auto">

        <h1 className="text-5xl font-bold mb-8">
          About ConstructCraft
        </h1>

        <div className="bg-white p-8 rounded-3xl shadow-lg">

          <p className="text-lg leading-8">

            ConstructCraft is a smart
            construction management platform
            designed to help users estimate
            project costs, find builders,
            purchase materials, manage
            projects, and track progress.

          </p>

        </div>

        <h2 className="text-3xl font-bold mt-12 mb-6">
          Team Members
        </h2>

        <div className="grid md:grid-cols-4 gap-6">

          <div className="bg-white p-6 rounded-2xl shadow">
            Souvik Das
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            Team Member 2
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            Team Member 3
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            Team Member 4
          </div>

        </div>

      </div>

    </div>
  );
}

export default About;