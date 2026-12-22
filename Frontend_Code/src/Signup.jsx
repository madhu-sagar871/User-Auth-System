import React from 'react';
import './Signup.css';
import { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Signup = () => {
  const initialValues = {
    username: "",
    email: "",
    password: "",
    confirmpassword: ""
  };

  const [data, setData] = useState(initialValues);
  const [showPassword, setShowPassword] = useState(false);
  const [showConformPassword, setShowConformPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // 1. YAHAN BANEGA: validateField function (handleChange se pehle)
  const validateField = (name, value, allValues = data) => {
    const trimmed = value.trim();

    if (name === "username") {
      if (!trimmed) return "*username is required";
      if (trimmed.length < 3) return "*username must be at least 3 characters";
      return "";
    }

    if (name === "email") {
      if (!trimmed) return "*email is required";
      if (!emailPattern.test(trimmed)) return "*please enter a valid email";
      return "";
    }

    if (name === "password") {
      if (!value) return "*password is required";
      if (value.length < 6) return "*password must be at least 6 characters";
      return "";
    }

    if (name === "confirmpassword") {
      if (!value) return "*confirm password is required";
      if (value !== allValues.password) return "*password and confirm password must match";
      return "";
    }

    return "";
  };

  // 2. YAHAN UPDATE HOGA: handleChange (touched field ka error live update karne ke liye)
  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedData = {
      ...data,
      [name]: value,
    };
    setData(updatedData);

    if (touched[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name, value, updatedData),
      }));
    }

    if (name === "password" && touched.confirmpassword) {
      setErrors((prev) => ({
        ...prev,
        confirmpassword: validateField(
          "confirmpassword",
          updatedData.confirmpassword,
          updatedData
        ),
      }));
    }
  };

  // 3. YAHAN BANEGA: handleBlur (jab user input se bahar nikle)
  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value, data),
    }));
  };

  const notify = () => toast("you have signup succesfully");

  // 4. YAHAN UPDATE HOGA: signUp (alert ki jagah errors & touched set honge)
  const signUp = (e) => {
    e.preventDefault();

    setTouched({
      username: true,
      email: true,
      password: true,
      confirmpassword: true,
    });

    const newErrors = {};
    Object.keys(data).forEach((field) => {
      const msg = validateField(field, data[field], data);
      if (msg) {
        newErrors[field] = msg;
      }
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      notify();
      console.log(data);
      setData(initialValues);
      setTouched({});
      setErrors({});
    } else {
      toast.error("Please fix the errors");
    }
  };

  return (
    <>
      <form onSubmit={signUp} noValidate>
        <div className='signupContainer'>

          <div className='username'>
            <input
              type="text"
              name="username"
              placeholder='enter username'
              onChange={handleChange}
              onBlur={handleBlur} // <-- yahan joda
              value={data.username}
            />
            {/* 5. YAHAN BADLEGA: purane <p> ki jagah yeh */}
            {touched.username && errors.username && <p className="error">{errors.username}</p>}
          </div>

          <div>
            <input
              type="email"
              name="email"
              placeholder='enter your email'
              onChange={handleChange}
              onBlur={handleBlur} // <-- yahan joda
              value={data.email}
            />
            {touched.email && errors.email && <p className="error">{errors.email}</p>}
          </div>

          <div>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder='create password'
              onChange={handleChange}
              onBlur={handleBlur} // <-- yahan joda
              value={data.password}
            />
            <span onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <FaEye /> : <FaEyeSlash />}
            </span>
            {touched.password && errors.password && <p className="error">{errors.password}</p>}
          </div>

          <div>
            <input
              type={showConformPassword ? "text" : "password"}
              name="confirmpassword"
              placeholder='retype password'
              onChange={handleChange}
              onBlur={handleBlur} // <-- yahan joda
              value={data.confirmpassword}
            />
            <span onClick={() => setShowConformPassword(!showConformPassword)}>
              {showConformPassword ? <FaEye /> : <FaEyeSlash />}
            </span>
            {touched.confirmpassword && errors.confirmpassword && (
              <p className="error">{errors.confirmpassword}</p>
            )}
          </div>

        </div>

        <button className='signupButton' type="submit">sign up</button>

        <ToastContainer />
      </form>
    </>
  );
};

export default Signup;
