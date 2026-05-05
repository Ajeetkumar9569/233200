import React, { useEffect, useState } from "react";
import { fetchNotifications } from "../services/api";
import NotificationCard from "../components/NotificationCard";
import FilterBar from "../components/FilterBar";

const Home = () => {
  const [data, setData] = useState([]);
  const [type, setType] = useState("");

  useEffect(() => {
    fetchNotifications(10, 1, type).then(setData);
  }, [type]);

  return (
    <div>
      <h2>All Notifications</h2>
      <FilterBar setType={setType} />

      {data.map((item) => (
        <NotificationCard key={item.ID} item={item} />
      ))}
    </div>
  );
};

export default Home;
