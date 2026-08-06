import React from "react";
import { Link } from "react-router-dom";

function HotelList() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      {/* Heading */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Hotels
          </h1>
          <p className="text-gray-500 mt-1">
            Manage hotel information
          </p>
        </div>

        <Link
          to="/hotels/add"
          className="bg-[#A93100] text-white px-5 py-2 rounded-lg hover:bg-[#8f2900]"
        >
          + Add Hotel
        </Link>
      </div>

      {/* Dummy Table */}
      <div className="overflow-x-auto bg-white rounded-xl shadow">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="text-left p-4">Hotel Name</th>

              <th className="text-left p-4">City</th>

              <th className="text-left p-4">Status</th>

              <th className="text-center p-4">Actions</th>

            </tr>

          </thead>

          <tbody>

            <tr className="border-t">

              <td className="p-4">Dummy Hotel</td>

              <td className="p-4">Kathmandu</td>

              <td className="p-4">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                  Published
                </span>
              </td>

              <td className="p-4">

                <div className="flex justify-center gap-3">

                  <Link
                    to="/hotels/view/1"
                    className="text-blue-600 hover:underline"
                  >
                    View
                  </Link>

                  <Link
                    to="/hotels/edit/1"
                    className="text-yellow-600 hover:underline"
                  >
                    Edit
                  </Link>

                </div>

              </td>

            </tr>

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default HotelList;