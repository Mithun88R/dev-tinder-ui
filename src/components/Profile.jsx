import axios from "axios";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "../utils/constants";
import UserCard from "./UserCard";
import { addUser } from "../redux/slices/userSlice";

const Profile = () => {
  const userData = useSelector((store) => store.user);

  const [firstName, setFirstName] = useState(userData?.firstName);
  const [lastName, setLastName] = useState(userData?.lastName);
  const [age, setAge] = useState(userData?.age);
  const [gender, setGender] = useState(userData?.gender);
  const [userImage, setUserImage] = useState(userData?.userImage);
  const [error, setError] = useState("");

  const [showToast, setShowToast] = useState(false);

  const dispatch = useDispatch();

  const handleUpdateProfile = async () => {
    try {
      const updateData = await axios.put(
        BASE_URL + "/profile/edit",
        { firstName, lastName, age, gender, userImage },
        { withCredentials: true },
      );
      dispatch(addUser(updateData?.data?.data));
      setShowToast(true);

      setTimeout(() => {
        setShowToast(false);
      }, 3000);
    } catch (err) {
      setError(err.response?.data);
    }
  };

  return (
    <div className="flex">
      <div className="flex justify-center m-5">
        <div className="card card-dash justify-center bg-base-300 w-96">
          <div className="card-body">
            <h2 className="card-title justify-center">Profile</h2>
            <div>
              <fieldset className="fieldset">
                <label className="label" htmlFor="firstName">
                  First Name
                </label>
                <input
                  type="text"
                  value={firstName}
                  className="input"
                  placeholder="Enter First Name"
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </fieldset>
              <fieldset className="fieldset">
                <label className="label" htmlFor="lastName">
                  Last Name
                </label>
                <input
                  type="text"
                  value={lastName}
                  className="input"
                  placeholder="Enter LastName"
                  onChange={(e) => setLastName(e.target.value)}
                />
              </fieldset>
              <fieldset className="fieldset">
                <label className="label" htmlFor="age">
                  Age
                </label>
                <input
                  type="text"
                  value={age}
                  className="input"
                  placeholder="Enter Age"
                  onChange={(e) => setAge(e.target.value)}
                />
              </fieldset>
              <fieldset className="fieldset">
                <label className="label" htmlFor="gender">
                  Gender
                </label>
                <select
                  className="select select-bordered w-full"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                >
                  <option value="" disabled>
                    Select Gender
                  </option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </fieldset>
              <fieldset className="fieldset">
                <label className="label" htmlFor="userImage">
                  User Image
                </label>
                <input
                  type="text"
                  value={userImage}
                  className="input"
                  onChange={(e) => setUserImage(e.target.value)}
                />
              </fieldset>
              <div className="card-actions p-2 justify-end">
                <p className="text-red-500">{error}</p>
                <button
                  className="btn btn-primary"
                  onClick={handleUpdateProfile}
                >
                  Update
                </button>
                {showToast && (
                  <div className="toast toast-bottom toast-start z-50">
                    <div className="alert alert-success">
                      <span>Profile updated successfully!</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <UserCard user={{ firstName, lastName, userImage, age, gender }} />
      </div>
    </div>
  );
};

export default Profile;
