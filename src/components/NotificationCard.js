import { Card, CardContent, Typography } from "@mui/material";

const NotificationCard = ({ data, viewed }) => {
  const { Type, Message, Timestamp } = data;

  return (
    <Card
      sx={{
        backgroundColor: viewed ? "#f5f5f5" : "#e3f2fd",
        marginBottom: 2,
        borderLeft: `6px solid ${
          Type === "Event" ? "#42a5f5" : Type === "Result" ? "#66bb6a" : "#ffa726"
        }`,
      }}
    >
      <CardContent>
        <Typography variant="h6">{Type}</Typography>
        <Typography>{Message}</Typography>
        <Typography variant="caption" color="text.secondary">
          {new Date(Timestamp).toLocaleString()}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default NotificationCard;
