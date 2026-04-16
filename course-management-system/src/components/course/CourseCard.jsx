import React, { useContext } from "react";
import { Auth } from "../../context/AuthContext";
import axios from "axios";
import { Link } from "react-router-dom";

const CourseCard = ({
  handleDelete,
  c_duration,
  c_img,
  c_name,
  c_fee,
  c_author,
  id,
}) => {
  const { user } = useContext(Auth);

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden w-full max-w-sm group">
      {/* Image */}
      <div className="h-48 w-full overflow-hidden relative">
        <img
          src={c_img}
          alt={c_name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />

        {/* Optional overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition"></div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-800 mb-1 line-clamp-1">
          {c_name}
        </h3>

        <p className="text-sm text-gray-500 mb-3">
          By <span className="font-medium">{c_author}</span>
        </p>

        {/* Info */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
            {c_duration} months
          </span>

          <span className="text-lg font-bold text-green-600">₹{c_fee}</span>
        </div>

        {/* Actions */}
        {user?.role === "admin" ? (
          <div className="flex gap-3">
            <Link
              to={`/update/${id}`}
              className="w-1/2 bg-yellow-400 text-white py-2 rounded-lg hover:bg-yellow-500 transition text-sm font-medium"
            >
              ✏️ Update
            </Link>

            <button
              className="w-1/2 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition text-sm font-medium"
              onClick={() => handleDelete(id)}
            >
              🗑 Delete
            </button>
          </div>
        ) : (
          <Link
            to={`/course/${id}`}
            className="w-full bg-blue-600 text-white py-2 px-2 rounded-lg hover:bg-blue-700 transition font-medium"
          >
            View Course
          </Link>
        )}
      </div>
    </div>
  );
};

export default CourseCard;
