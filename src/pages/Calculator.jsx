import { useState } from "react";

function Calculator() {
  const [area, setArea] = useState("");
  const [floors, setFloors] = useState(1);
  const [quality, setQuality] = useState("standard");
  const [result, setResult] = useState(null);

  const calculateCost = () => {
    if (!area || area <= 0) {
      alert("Enter valid area");
      return;
    }

    let rate = 1800;

    if (quality === "basic") rate = 1500;
    if (quality === "standard") rate = 1800;
    if (quality === "premium") rate = 2500;

    const totalArea = area * floors;

    const estimatedCost = totalArea * rate;

    const cement = Math.round(totalArea * 0.4);
    const steel = Math.round(totalArea * 4);
    const bricks = Math.round(totalArea * 8);
    const labour = Math.round(estimatedCost * 0.25);
    const paint = Math.round(totalArea * 0.06);

    setResult({
      estimatedCost,
      cement,
      steel,
      bricks,
      labour,
      paint,
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-6">

      <h1 className="text-5xl font-bold text-center mb-10">
        Construction Cost Calculator
      </h1>

      <div className="max-w-4xl mx-auto bg-white p-8 rounded-3xl shadow-xl">

        <div className="grid md:grid-cols-3 gap-5">

          <input
            type="number"
            placeholder="Area (sq ft)"
            className="border p-4 rounded-xl"
            value={area}
            onChange={(e) =>
              setArea(e.target.value)
            }
          />

          <input
            type="number"
            placeholder="Floors"
            className="border p-4 rounded-xl"
            value={floors}
            onChange={(e) =>
              setFloors(Number(e.target.value))
            }
          />

          <select
            className="border p-4 rounded-xl"
            value={quality}
            onChange={(e) =>
              setQuality(e.target.value)
            }
          >
            <option value="basic">
              Basic
            </option>

            <option value="standard">
              Standard
            </option>

            <option value="premium">
              Premium
            </option>
          </select>

        </div>

        <button
          onClick={calculateCost}
          className="
          mt-8
          w-full
          bg-orange-500
          text-white
          py-4
          rounded-xl
          text-lg
          font-semibold
          hover:bg-orange-600
          transition
        "
        >
          Calculate Construction Cost
        </button>

      </div>

      {result && (

        <div className="max-w-6xl mx-auto mt-10">

          <div className="bg-green-500 text-white p-8 rounded-3xl shadow-lg text-center mb-8">

            <h2 className="text-2xl font-bold">
              Estimated Project Cost
            </h2>

            <p className="text-5xl font-bold mt-3">
              ₹ {result.estimatedCost.toLocaleString()}
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">

            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="font-bold text-lg">
                Cement
              </h3>

              <p className="text-3xl text-orange-500 mt-3">
                {result.cement}
              </p>

              <p>Bags</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="font-bold text-lg">
                Steel
              </h3>

              <p className="text-3xl text-orange-500 mt-3">
                {result.steel}
              </p>

              <p>Kg</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="font-bold text-lg">
                Bricks
              </h3>

              <p className="text-3xl text-orange-500 mt-3">
                {result.bricks}
              </p>

              <p>Units</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="font-bold text-lg">
                Labour
              </h3>

              <p className="text-3xl text-orange-500 mt-3">
                ₹ {result.labour.toLocaleString()}
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="font-bold text-lg">
                Paint
              </h3>

              <p className="text-3xl text-orange-500 mt-3">
                {result.paint}
              </p>

              <p>Litres</p>
            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Calculator;