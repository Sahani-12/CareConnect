import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

const MyAppointments = () => {
  const { doctors } = useContext(AppContext);

  return (
    <div className="px-4 sm:px-10 lg:px-20 my-10">
      <p className="text-2xl font-semibold mb-6 text-gray-700">
        My Appointments
      </p>

      <div className="flex flex-col gap-6">
        {doctors.slice(0, 3).map((item, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row gap-6 border rounded-xl p-5 shadow-sm bg-white items-stretch"
          >
            {/* Image */}
            <div className="md:w-40 w-full bg-blue-50 rounded-xl overflow-hidden flex">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Doctor Info */}
            <div className="flex-1 space-y-1 text-gray-600 flex flex-col justify-center">
              <p className="text-lg font-semibold text-gray-800">{item.name}</p>
              <p className="text-sm">{item.speciality}</p>

              <p className="text-sm font-medium mt-2 text-gray-700">Address</p>
              <p className="text-sm">{item.address.line1}</p>
              <p className="text-sm">{item.address.line2}</p>

              <p className="text-sm mt-2">
                <span className="font-medium text-gray-700">Date & Time:</span>{" "}
                25 July | 8:30 PM
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2 justify-end">
              <button className="text-sm text-stone-500 text-center sm:min-w-48 py-2 border hover:bg-primary hover:text-white transition-all duration-300">
                Pay Online
              </button>
              <button className="text-sm text-stone-500 text-center sm:min-w-48 py-2 border hover:bg-red-600 hover:text-white transition-all duration-300">
                Cancel Appointment
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyAppointments;
