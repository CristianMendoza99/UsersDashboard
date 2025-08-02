import { User } from "@interfaces";
import { Card, CardContent, Typography, Avatar } from "@mui/material";

interface UserCardProps {
  user: User;
  onClick: () => void;
}

const UserCard = ({ user, onClick }: UserCardProps) => (
  <Card
    onClick={onClick}
    sx={{ width: "100%",  maxWidth: 240, borderRadius: "16px", textAlign: "center", boxShadow: 3, padding: 2, }}
  >
    <Avatar
      src={user.picture.large}
      alt={user.name.first}
      sx={{ width: 80, height: 80, margin: "0 auto", mb: 2 }}
    />
    <CardContent>
      <Typography fontWeight="bold">
        {user.name.first} {user.name.last}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {user.email}
      </Typography>
    </CardContent>
  </Card>
);

export default UserCard;
