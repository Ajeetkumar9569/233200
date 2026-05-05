const priorityMap = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

export const sortNotifications = (data) => {
  return data.sort((a, b) => {
    const p = priorityMap[b.Type] - priorityMap[a.Type];
    if (p !== 0) return p;

    return new Date(b.Timestamp) - new Date(a.Timestamp);
  });
};
