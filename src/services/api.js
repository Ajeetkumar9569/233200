export const fetchNotifications = async (limit = 10, page = 1, notification_type = "") => {
  const params = new URLSearchParams();
  if (limit) params.append("limit", limit);
  if (page) params.append("page", page);
  if (notification_type) params.append("notification_type", notification_type);

  const res = await fetch(`[20.207.122.201](http://20.207.122.201/evaluation-service/notifications?${params.toString()})`);
  if (!res.ok) throw new Error("Failed to fetch notifications");
  return res.json();
};
