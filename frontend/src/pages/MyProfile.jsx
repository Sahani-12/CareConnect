import React, { useState } from "react";
import { assets } from "../assets/assets";

const MyProfile = () => {
  const [userData, setUserData] = useState({
    name: "John Doe",
    image: assets.profile_pic,
    email: "john.doe@example.com",
    phone: "+1 234 567 890",
    address: {
      line1: "12th Cross, Richmond Town",
      line2: "Circle, Church Street, London",
    },
    gender: "Male",
    dob: "2000-01-01",
  });

  const [isEdit, setIsEdit] = useState(false);

  return (
    <div className="px-4 sm:px-10 lg:px-20 my-10">
      <div className="max-w-3xl mx-auto bg-white shadow-md rounded-xl p-6">
        {/* Profile Header */}
        <div className="flex items-center gap-6 mb-6">
          <img
            src={userData.image}
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover border"
          />

          <div className="flex-1">
            {isEdit ? (
              <input
                type="text"
                value={userData.name}
                onChange={(e) =>
                  setUserData((prev) => ({ ...prev, name: e.target.value }))
                }
                className="border rounded px-3 py-2 w-full"
              />
            ) : (
              <p className="text-xl font-semibold text-gray-800">
                {userData.name}
              </p>
            )}
            <p className="text-sm text-gray-500">{userData.email}</p>
          </div>
        </div>

        <hr className="my-4" />

        {/* Contact Info */}
        <div className="mb-6">
          <p className="text-gray-700 font-semibold mb-2">
            Contact Information
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Phone</p>
              {isEdit ? (
                <input
                  type="text"
                  value={userData.phone}
                  onChange={(e) =>
                    setUserData((prev) => ({
                      ...prev,
                      phone: e.target.value,
                    }))
                  }
                  className="border rounded px-3 py-2 w-full"
                />
              ) : (
                <p>{userData.phone}</p>
              )}
            </div>

            <div>
              <p className="text-gray-500">Gender</p>
              {isEdit ? (
                <select
                  value={userData.gender}
                  onChange={(e) =>
                    setUserData((prev) => ({
                      ...prev,
                      gender: e.target.value,
                    }))
                  }
                  className="border rounded px-3 py-2 w-full"
                >
                  <option>Male</option>
                  <option>Female</option>
                </select>
              ) : (
                <p>{userData.gender}</p>
              )}
            </div>

            <div>
              <p className="text-gray-500">Birthday</p>
              {isEdit ? (
                <input
                  type="date"
                  value={userData.dob}
                  onChange={(e) =>
                    setUserData((prev) => ({ ...prev, dob: e.target.value }))
                  }
                  className="border rounded px-3 py-2 w-full"
                />
              ) : (
                <p>{userData.dob}</p>
              )}
            </div>
          </div>
        </div>

        {/* Address */}
        <div className="mb-6">
          <p className="text-gray-700 font-semibold mb-2">Address</p>
          {isEdit ? (
            <div className="flex flex-col gap-2">
              <input
                type="text"
                value={userData.address.line1}
                onChange={(e) =>
                  setUserData((prev) => ({
                    ...prev,
                    address: { ...prev.address, line1: e.target.value },
                  }))
                }
                className="border rounded px-3 py-2 w-full"
              />
              <input
                type="text"
                value={userData.address.line2}
                onChange={(e) =>
                  setUserData((prev) => ({
                    ...prev,
                    address: { ...prev.address, line2: e.target.value },
                  }))
                }
                className="border rounded px-3 py-2 w-full"
              />
            </div>
          ) : (
            <p className="text-sm text-gray-600">
              {userData.address.line1}
              <br />
              {userData.address.line2}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex justify-end">
          {isEdit ? (
            <button
              onClick={() => setIsEdit(false)}
              className="bg-primary text-white px-6 py-2 rounded-full hover:opacity-90 transition"
            >
              Save Information
            </button>
          ) : (
            <button
              onClick={() => setIsEdit(true)}
              className="border border-primary text-primary px-6 py-2 rounded-full hover:bg-primary hover:text-white transition"
            >
              Edit Profile
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
