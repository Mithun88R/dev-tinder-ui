import axios from "axios";
import React from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { removeFeeds } from "../redux/slices/feedSlice";

const UserCard = ({ user }) => {
  console.log("user", user);
  const dispatch = useDispatch();

  const handleSendRequest = async (status, _id) => {
    try {
      const res = await axios.post(
        BASE_URL + "/request/send/" + status + "/" + _id,
        {},
        { withCredentials: true },
      );
      dispatch(removeFeeds(_id));
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <div className="card bg-base-300 w-96 p-2 m-5 shadow-lg">
      <figure className="px-10 pt-10 w-full h-64 overflow-hidden ">
        <img
          src={user?.userImage}
          alt="photo"
          className="w-full h-full object-contain rounded-xl"
        />
      </figure>
      <div className="card-body items-center text-center">
        <h2 className="card-title">
          {user?.firstName + " " + user?.lastName}{" "}
        </h2>
        <span>{user?.age ?? ""}</span>
        <span>{user?.gender}</span>
        <span>{user?.skills?.join(", ") ?? ""}</span>
        <div className="card-actions ">
          <button
            className="btn btn-error"
            onClick={() => handleSendRequest("ignored", user?._id)}
          >
            Ignore
          </button>
          <button
            className="btn btn-primary"
            onClick={() => handleSendRequest("interested", user?._id)}
          >
            Interested
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
