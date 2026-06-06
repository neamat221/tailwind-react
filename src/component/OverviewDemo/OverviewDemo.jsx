import React from "react";

const OverviewDemo = () => {
  return (
    <section className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="text-center max-w-3xl">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Overview Demo</h1>
        <p className="text-lg text-gray-600 mb-8">
          This is a demo overview section.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Users", value: "10K+" },
            { title: "Revenue", value: "$5M" },
            { title: "Growth", value: "120%" },
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-gray-500 text-sm font-medium">{item.title}</h3>
              <p className="text-3xl font-bold text-indigo-600 mt-2">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OverviewDemo;
