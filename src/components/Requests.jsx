import axios from "axios";
import React, { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addRequest, removeRequest } from "../redux/slices/requestSlice";
import { removeFeeds } from "../redux/slices/feedSlice";

const Requests = () => {
  const requestData = useSelector((store) => store.requests);
  const loginUser = useSelector((store) => store.user);

  console.log("requestData", requestData);
  const dispatch = useDispatch();

  const fetchRequest = async () => {
    try {
      const res = await axios.get(
        BASE_URL + "/user/request/received",

        {
          withCredentials: true,
        },
      );
      console.log(res.data.data);
      console.log("request", res);
      dispatch(addRequest(res.data.data));
    } catch (err) {
      console.log(err.message);
    }
  };
  useEffect(() => {
    fetchRequest();
  }, []);

  const reviewRequest = async (status, _id) => {
    try {
      const res = await axios.post(
        BASE_URL + "/request/receive/" + status + "/" + _id,
        {},
        { withCredentials: true },
      );
      dispatch(removeRequest(_id));
    } catch (err) {
      console.log(err.message);
    }
  };

  if (!requestData) return;

  if (requestData.length == 0) return <h1>No Request found</h1>;
  console.log(requestData.length);

  return (
    <div className=" text-center my-10">
      <h1 className="text-bold text-3xl m-2">Request</h1>
      {requestData.map((request) => {
        const { _id, firstName, lastName, userImage, age, gender, skills } =
          request.fromUserId;
        return (
          <div
            key={_id}
            className="p-4 m-4 flex justify-between items-center rounded-lg bg-base-300 w-2/3 mx-auto"
          >
            <div className="p-2 m-2">
              <img
                alt="photo"
                src={userImage}
                className="rounded-full w-20 h-20"
              />
            </div>
            <div className="p-2 m-2 text-left">
              {" "}
              <h2 className="font-bold text-2xl">
                {firstName + " " + lastName}
              </h2>
              <p>{age}</p>
              <p>{gender}</p>
              {/* <p>{skills.split(",")}</p> */}
            </div>
            <div className="p-2 m-2 ">
              <button
                className="btn btn-secondary mx-2"
                onClick={() => reviewRequest("rejected", request._id)}
              >
                Reject
              </button>
              <button
                className="btn btn-primary mx-2"
                onClick={() => reviewRequest("accepted", request._id)}
              >
                Accept
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Requests;
