import React, { useEffect, useState } from "react";
import { fetchNotifications } from "../services/api";
import { sortNotifications } from "../services/sort";
import NotificationCard from "../components/NotificationCard";

const Priority = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchNotifications(50, 1).then((res) => {
      const sorted = sortNotifications(res);
      setData(sorted.slice(0, 10));
    });
  }, []);

  return (
    <div>
      <h2>Top Priority Notifications</h2>

      {data.map((item) => (
        <NotificationCard key={item.ID} item={item} />
      ))}
    </div>
  );
};

export default Priority;
