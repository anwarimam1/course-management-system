import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";

const UpdateCourse = () => {
  let navigate = useNavigate();
  let { id } = useParams();

  const [courseData, setCourseData] = useState({
    c_name: "",
    c_image: "",
    c_duration: "",
    c_fee: "",
    c_author: "",
  });

  const getCourse = async () => {
    try {
      let res = await axios.get(`http://localhost:3000/course/${id}`);
      setCourseData(res.data);
    } catch (err) {
      console.log(err);
      toast.error("Error fetching course");
    }
  };

  useEffect(() => {
    getCourse();
  }, [id]);

  const { c_name, c_image, c_duration, c_fee, c_author } = courseData;

  const handleChange = (e) => {
    setCourseData({ ...courseData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!c_name || !c_duration || !c_fee || !c_author || !c_image) {
      return toast.error("All fields are required");
    }

    try {
      let res = await axios.put(
        `http://localhost:3000/course/${id}`,
        courseData
      );

      if (res.status === 200) {
        toast.success("Course updated successfully");
        navigate("/");
      }
    } catch (err) {
      toast.error("Error updating course");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg border">
        <h2 className="text-3xl font-bold mb-6 text-center">Update Course</h2>

        <input name="c_name" value={c_name} onChange={handleChange} placeholder="Course Name" className="input" />
        <input name="c_duration" value={c_duration} onChange={handleChange} placeholder="Duration" className="input" />
        <input name="c_author" value={c_author} onChange={handleChange} placeholder="Author" className="input" />
        <input name="c_fee" value={c_fee} onChange={handleChange} placeholder="Fee" className="input" />
        <input name="c_image" value={c_image} onChange={handleChange} placeholder="Image URL" className="input" />

        <button className="btn">Update Course</button>
      </form>
    </div>
  );
};

export default UpdateCourse;