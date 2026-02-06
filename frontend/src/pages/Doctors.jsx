import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Doctors = () => {
  const { speciality } = useParams();
  const [filterDoc, setFilterDoc] = useState([]);
  const navigate = useNavigate();
  const { doctors } = useContext(AppContext);

  const applyFilter = () => {
    if (speciality) {
      setFilterDoc(doctors.filter((doc) => doc.speciality === speciality));
    } else {
      setFilterDoc(doctors);
    }
  };

  useEffect(() => {
    applyFilter();
  }, [doctors, speciality]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <p className="text-gray-600 mb-6">
        Browse through the doctors specialist.
      </p>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters */}
        <div className="flex flex-row lg:flex-col gap-3 overflow-x-auto lg:overflow-visible">
          {[
            "General physician",
            "Gynecologist",
            "Dermatologist",
            "Pediatricians",
            "Neurologist",
            "Gastroenterologist",
          ].map((sp) => (
            <p
              key={sp}
              onClick={() =>
                speciality === sp ? navigate("/doctors") : navigate(`/doctors/${sp}`)
              }
              className={`whitespace-nowrap px-4 py-2 border rounded-lg text-sm cursor-pointer transition-all
                ${
                  speciality === sp
                    ? "bg-indigo-100 border-indigo-300 text-indigo-900"
                    : "border-gray-300 text-gray-600 hover:bg-gray-100"
                }`}
            >
              {sp}
            </p>
          ))}
        </div>

        {/* Doctors Grid */}
        <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 pt-1">
          {filterDoc.map((item, index) => (
            <div
              key={index}
              onClick={() => navigate(`/appointment/${item._id}`)}
              className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500"
            >
              {/* SAME IMAGE */}
              <img className="bg-blue-50 w-full" src={item.image} alt="" />

              {/* SAME CONTENT */}
              <div className="p-4">
                <div className="flex items-center gap-2 text-sm text-center text-green-500">
                  <p className="w-2 h-2 bg-green-500 rounded-full"></p>
                  <p>Available</p>
                </div>
                <p className="text-gray-900 text-lg font-medium">{item.name}</p>
                <p className="text-gray-600 text-sm">{item.speciality}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Doctors;
