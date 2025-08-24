import React, { useEffect, useState } from "react";
import { getStudentProfile, updateStudentProfile } from "../../../api/StudentApi/viewprofile";

const StudentProfile = () => {
  const [profile, setProfile] = useState({
    username: "",
    email: "",
    contact: "",
    password: "",
  });

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchProfile();
  }, []);

const fetchProfile = async () => {
  try {
    setLoading(true);
    const data = await getStudentProfile();
    // data.msg might be { result: [...] }
    setProfile(data.msg.result ? data.msg.result[0] : data.msg[0]);
  } catch (err) {
    setMessage(err.msg || "Error fetching profile");
  } finally {
    setLoading(false);
  }
};


  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const data = await updateStudentProfile(profile);
    // data.msg may be an object, extract a string
    const msg = typeof data.msg === "string" ? data.msg : data.msg.result || "Profile updated";
    setMessage(msg);
  } catch (err) {
    setMessage(err.msg || "Error updating profile");
  }
};


  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "80vh", background: "linear-gradient(135deg, skyblue)" }}
    >
      <div className="card shadow-sm p-4" style={{ maxWidth: "500px", width: "100%" }}>
        <h2 className="text-center mb-4">My Profile</h2>

        {message && (
          <div className="alert alert-info text-center" role="alert">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="username" className="form-label">
              Username
            </label>
            <input
              type="text"
              id="username"
              name="username"
              value={profile.username}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="contact" className="form-label">
              Contact
            </label>
            <input
              type="text"
              id="contact"
              name="contact"
              value={profile.contact}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={profile.password}
              onChange={handleChange}
              className="form-control"
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Update Profile
          </button>
        </form>
      </div>
    </div>
  );
};

export default StudentProfile;
