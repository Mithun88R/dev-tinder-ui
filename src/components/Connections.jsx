import axios from "axios";
import React, { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addConnections } from "../redux/slices/connectionSlice";

const Connections = () => {
  const userConnections = useSelector((store) => store.connections);
  //console.log("userConnections", userConnections);
  const dispatch = useDispatch();
  const fetchConnections = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });
      console.log(res.data.data);
      dispatch(addConnections(res.data.data));
    } catch (err) {
      console.log(err.message);
    }
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  if (!userConnections) return;

  if (userConnections.length == 0) return <h1>No Connections found</h1>;
  console.log(userConnections.length);
  return (
    <div className=" text-center my-10">
      <h1 className="text-bold text-3xl m-2">Connections</h1>
      {userConnections.map((connection) => {
        const { _id, firstName, lastName, userImage, age, gender, skills } =
          connection;
        return (
          <div
            key={_id}
            className="p-4 m-4 flex  rounded-lg bg-base-300 w-1/2 mx-auto"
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
          </div>
        );
      })}
    </div>
  );
};

export default Connections;
