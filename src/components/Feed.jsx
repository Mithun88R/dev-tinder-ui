import axios from "axios";
import React, { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addFeeds, removeFeeds } from "../redux/slices/feedSlice";
import UserCard from "./UserCard";

const Feed = () => {
  const feeds = useSelector((store) => store.feed);
  const dispatch = useDispatch();
  const feedData = async () => {
    try {
      if (!feeds) {
        const res = await axios.get(BASE_URL + "/user/feed", {
          withCredentials: true,
        });
        console.log("feeds", res);
        dispatch(addFeeds(res.data));
      }
    } catch (err) {
      console.log(err.response.data);
    }
  };

  useEffect(() => {
    feedData();
  }, []);
  if (!feeds) return;

  if (feeds.length == 0) return <h1>No Feed Found</h1>;
  return (
    feeds && (
      <div className="flex justify-center">
        <UserCard user={feeds[0]} />
      </div>
    )
  );
};

export default Feed;
