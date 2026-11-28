import React from "react";

const UserCard = ({ user }) => {
  console.log(user);
  const handleUserFeed = async (status) => {
    try {
    } catch (err) {
      console.log(err?.response?.data);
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
            onClick={() => handleUserFeed("ignored")}
          >
            Ignore
          </button>
          <button
            className="btn btn-primary"
            onClick={() => handleUserFeed("interested")}
          >
            Interested
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
