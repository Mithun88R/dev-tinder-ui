import axios from "axios";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../redux/slices/userSlice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";

const Login = () => {
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/login",
        {
          emailId,
          password,
        },
        { withCredentials: true },
      );
      dispatch(addUser(res.data));
      navigate("/feeds");
    } catch (err) {
      setError(err?.response?.data || "Something went wrong");
    }
  };
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="flex justify-center m-2 p-2 "
    >
      <div className="card card-dash justify-center bg-base-300 w-96">
        <div className="card-body">
          <h2 className="card-title justify-center">Login</h2>
          <div>
            <fieldset className="fieldset">
              <label className="label" htmlFor="emailId">
                Email Id
              </label>
              <input
                type="text"
                value={emailId}
                className="input"
                placeholder="Enter Email Id"
                onChange={(e) => setEmailId(e.target.value)}
              />
            </fieldset>
            <fieldset className="fieldset">
              <label className="label" htmlFor="password">
                Password
              </label>
              <input
                type="password"
                value={password}
                className="input"
                placeholder="Enter Password"
                onChange={(e) => setPassword(e.target.value)}
              />
            </fieldset>
            <div className="card-actions p-2 justify-end">
              <p className="text-red-500">{error}</p>
              <button className="btn btn-primary" onClick={handleLogin}>
                Login
              </button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default Login;
