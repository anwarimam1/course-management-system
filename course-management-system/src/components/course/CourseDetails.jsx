import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { Auth } from "../../context/AuthContext";
import toast from "react-hot-toast";
import { v4 as uuid  } from "uuid";
import { Cart } from "../../context/CartContext";

const CourseDetails = () => {
  let { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);

  const { fetchCart } = useContext(Cart);

  const { user } = useContext(Auth);

  const handleAddToCart = async () => {
    if (!user) {
      return toast.error("Please login to add to cart");
    }

    try {
      // ✅ Check duplicate
      let res = await axios.get(
        `http://localhost:3000/cart?courseId=${course.id}&userId=${user.id}`,
      );

      if (res.data.length > 0) {
        return toast.error("Course already in cart");
      }

      // ✅ Add FULL course object
      await axios.post("http://localhost:3000/cart", {
        id: uuid(),
        userId: user.id,
        courseId: course.id,
        course: course, // 🔥 FULL OBJECT
      });[]

      fetchCart(); // 🔄 Refresh cart count in Navbar

      toast.success("Course added to cart");
    } catch (err) {
  console.log("ERROR 👉", err);
  console.log("RESPONSE 👉", err.response);
  toast.error(err.message);
}
  };

  useEffect(() => {
    const getCourse = async () => {
      let res = await axios.get(`http://localhost:3000/course/${id}`);
      setCourse(res.data);
    };
    getCourse();
  }, [id]);

  if (!course) return <h2>Loading...</h2>;

  return (
    <div className="bg-gray-50 py-10 px-4 flex flex-col items-center">
      {/* 🔙 Back Button */}
      <div className="w-full max-w-4xl mb-4">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md hover:bg-gray-100 transition text-sm font-medium text-gray-700 hover:text-blue-600"
        >
          ← Back to Courses
        </button>
      </div>

      {/* 📦 Card */}
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden max-w-4xl w-full grid md:grid-cols-2">
        {/* Image Section */}
        <div className="h-64 md:h-full overflow-hidden">
          <img
            src={course.c_img}
            alt={course.c_name}
            className="w-full h-full object-cover hover:scale-105 transition duration-300"
          />
        </div>

        {/* Content Section */}
        <div className="p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              {course.c_name}
            </h2>

            <p className="text-gray-600 mb-4">
              By <span className="font-medium">{course.c_author}</span>
            </p>

            <div className="flex items-center gap-4 mb-4">
              <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
                {course.c_duration} Months
              </span>

              <span className="text-green-600 font-bold text-xl">
                ₹{course.c_fee}
              </span>
            </div>

            <p className="text-gray-500 text-sm">
              This course will help you master key concepts with practical
              examples and hands-on learning.
            </p>
          </div>

          {/* Action Button */}
          <button
            onClick={handleAddToCart}
            className="mt-6 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition font-medium"
          >
            🛒 Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
