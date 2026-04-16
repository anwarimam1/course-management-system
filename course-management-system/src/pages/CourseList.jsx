import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import CourseCard from "../components/course/CourseCard";

const CourseList = () => {
  const [allCourses, setAllCourses] = useState([]);

  let handleCourseDelete = async (id) => {
    await axios.delete(`http://localhost:3000/course/${id}`);
    let filtered = allCourses?.filter((el) => el.id != id);
    setAllCourses(filtered);
  };

  const getAllCourses = async () => {
    try {
      const res = await axios.get("http://localhost:3000/course");
      setAllCourses(res.data);
    } catch (err) {
      toast.error("Not able to get courses");
    }
  };

  useEffect(() => {
    getAllCourses();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      {/* Heading */}
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        Explore Courses
      </h2>

      {/* Grid */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {allCourses.length > 0 ? (
          allCourses.map((el) => (
            <CourseCard handleDelete={handleCourseDelete} key={el.id} {...el} />
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No courses available
          </p>
        )}
      </div>
    </div>
  );
};

export default CourseList;
