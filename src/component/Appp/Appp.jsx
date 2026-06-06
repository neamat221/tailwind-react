import React from "react";

const data = [
  { id: 1, name: "Rahim", email: "rahim@mail.com", role: "Admin", status: "Active" },
  { id: 2, name: "Karim", email: "karim@mail.com", role: "Editor", status: "Active" },
  { id: 3, name: "Sakib", email: "sakib@mail.com", role: "Viewer", status: "Inactive" },
  { id: 4, name: "Nadim", email: "nadim@mail.com", role: "Editor", status: "Active" },
  { id: 5, name: "Jannat", email: "jannat@mail.com", role: "Admin", status: "Active" },
  { id: 6, name: "Ayesha", email: "ayesha@mail.com", role: "Viewer", status: "Active" },
  { id: 7, name: "Tanvir", email: "tanvir@mail.com", role: "Editor", status: "Inactive" },
  { id: 8, name: "Mim", email: "mim@mail.com", role: "Viewer", status: "Active" },
];

const Appp = () => {
  return (
    <section className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-5xl">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Appp Component</h2>
        <div className="overflow-x-auto rounded-xl shadow-md">
          <table className="w-full bg-white">
            <thead>
              <tr className="bg-indigo-600 text-white text-left">
                <th className="p-4 font-semibold">Name</th>
                <th className="p-4 font-semibold">Email</th>
                <th className="p-4 font-semibold">Role</th>
                <th className="p-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => (
                <tr key={row.id} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  <td className="p-4 text-gray-800 font-medium">{row.name}</td>
                  <td className="p-4 text-gray-600">{row.email}</td>
                  <td className="p-4">
                    <span className="px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 text-indigo-700">
                      {row.role}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      row.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Appp;
