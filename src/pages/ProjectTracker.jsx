function ProjectTracker() {
  const tasks = [
    {
      name: "Planning & Design",
      status: "Completed",
      date: "Week 1",
    },
    {
      name: "Foundation Work",
      status: "Completed",
      date: "Week 2",
    },
    {
      name: "Structure & Columns",
      status: "Completed",
      date: "Week 4",
    },
    {
      name: "Roofing",
      status: "Completed",
      date: "Week 6",
    },
    {
      name: "Electrical & Plumbing",
      status: "In Progress",
      date: "Week 8",
    },
    {
      name: "Painting & Finishing",
      status: "Pending",
      date: "Week 10",
    },
  ];

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const progress = Math.round(
    (completed / tasks.length) * 100
  );

  return (
    <div className="min-h-screen bg-gray-100 pt-28 px-6 pb-16">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-5xl font-extrabold mb-3">
          Project Tracker
        </h1>

        <p className="text-gray-500 mb-10">
          Track every major construction milestone from planning to finishing.
        </p>

        <div className="grid lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-lg">

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">
                Residential House Project
              </h2>

              <span className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full font-bold">
                {progress}% Complete
              </span>
            </div>

            <div className="bg-gray-200 h-5 rounded-full mb-10">
              <div
                className="bg-orange-500 h-5 rounded-full"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            <div className="space-y-5">
              {tasks.map((task, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-gray-50 p-5 rounded-2xl border"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                        task.status === "Completed"
                          ? "bg-green-500 text-white"
                          : task.status === "In Progress"
                          ? "bg-orange-500 text-white"
                          : "bg-gray-300 text-gray-700"
                      }`}
                    >
                      {task.status === "Completed"
                        ? "✓"
                        : index + 1}
                    </div>

                    <div>
                      <h3 className="font-bold">
                        {task.name}
                      </h3>

                      <p className="text-gray-500 text-sm">
                        {task.date}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`px-4 py-2 rounded-full text-sm font-bold ${
                      task.status === "Completed"
                        ? "bg-green-100 text-green-600"
                        : task.status === "In Progress"
                        ? "bg-orange-100 text-orange-600"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {task.status}
                  </span>
                </div>
              ))}
            </div>

          </div>

          <div className="bg-slate-950 text-white p-8 rounded-3xl shadow-lg h-fit">

            <h2 className="text-2xl font-bold mb-6">
              Project Summary
            </h2>

            <div className="space-y-5">
              <div>
                <p className="text-gray-400">
                  Project Type
                </p>
                <p className="font-bold">
                  Residential House
                </p>
              </div>

              <div>
                <p className="text-gray-400">
                  Location
                </p>
                <p className="font-bold">
                  Kolkata
                </p>
              </div>

              <div>
                <p className="text-gray-400">
                  Budget
                </p>
                <p className="font-bold">
                  ₹35,00,000
                </p>
              </div>

              <div>
                <p className="text-gray-400">
                  Builder
                </p>
                <p className="font-bold">
                  Roy Construction
                </p>
              </div>

              <div>
                <p className="text-gray-400">
                  Estimated Completion
                </p>
                <p className="font-bold">
                  Week 12
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default ProjectTracker;