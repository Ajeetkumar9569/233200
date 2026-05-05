import { useEffect, useState } from "react";
import { fetchNotifications } from "../utils/api";
import NotificationCard from "../components/NotificationCard";
import FilterBar from "../components/FilterBar";
import { Container } from "@mui/material";

const HomePage = () => {
  const [notifications, setNotifications] = useState([]);
  const [viewedIds, setViewedIds] = useState([]);
  const [limit, setLimit] = useState(5);
  const [page, setPage] = useState(1);
  const [type, setType] = useState("");

  const loadData = async () => {
    try {
      const data = await fetchNotifications(limit, page, type);
      setNotifications(data.notifications);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const markAsViewed = (id) =>
    setViewedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));

  return (
    <Container>
      <h1>Notifications</h1>
      <FilterBar
        type={type}
        setType={setType}
        page={page}
        setPage={setPage}
        limit={limit}
        setLimit={setLimit}
        onApply={loadData}
      />
      {notifications.map((n) => (
        <div key={n.ID} onClick={() => markAsViewed(n.ID)}>
          <NotificationCard data={n} viewed={viewedIds.includes(n.ID)} />
        </div>
      ))}
    </Container>
  );
};

export default HomePage;
