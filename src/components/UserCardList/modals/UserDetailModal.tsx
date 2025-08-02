import { modalStyle  } from "./UserDetailModal.styles";
import { Avatar, Box, Modal, Typography } from "@mui/material";
import {useTranslation} from "react-i18next";

interface Props {
  open: boolean;
  onClose: () => void;
  user: any | null;
}

const isValidCoordinate = (lat: any, lon: any) => {
  const latNum = parseFloat(lat);
  const lonNum = parseFloat(lon);
  return (
    !isNaN(latNum) &&
    !isNaN(lonNum) &&
    latNum >= -90 &&
    latNum <= 90 &&
    lonNum >= -180 &&
    lonNum <= 180
  );
};

const UserDetailModal = ({ open, onClose, user }: Props) => {
  if (!user) return null;
  const {t} = useTranslation();
  const fullName = `${user.name.first} ${user.name.last}`;
  const age = user.dob?.age;
  const gender = user.gender === "male" ? t('labels.male') : t('labels.female');
  const email = user.email;
  const lat = user.location?.coordinates?.latitude;
  const lon = user.location?.coordinates?.longitude;

  const hasValidCoords = isValidCoordinate(lat, lon);

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={modalStyle}>
        <Typography variant="h6" textAlign="center" mb={3}>
        { t('modal.title')}
        </Typography>

        <Box
          display="flex"
          flexDirection={{ xs: "column", sm: "row" }}
          alignItems="stretch"
          height="100%"
          gap={2}
        >      
          <Box
            flex={1}
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            gap={1}
            borderRight={{ sm: "1px solid #e0e0e0" }}
            pr={{ sm: 2 }}
            pb={{ xs: 2, sm: 0 }}
          >
            <Avatar
              src={user.picture.large}
              alt={fullName}
              sx={{ width: 200, height: 200 }}
            />
            <Typography variant="h6" fontWeight="bold">
              {fullName}
            </Typography>
          </Box>

          {/* Lado derecho */}
          <Box flex={2} display="flex" flexDirection="column" gap={1}>
            <Typography>
              <strong>{ t('modal.age')}:</strong> {age}
            </Typography>
            <Typography>
              <strong>{ t('modal.gender')}:</strong> {gender}
            </Typography>
            <Typography>
              <strong>{ t('modal.mail')}</strong> {email}
            </Typography>

            <Box
              mt={2}
              sx={{
                height: "300px",
                width: "100%",
                borderRadius: 1,
                overflow: "hidden",
              }}
            >
              {hasValidCoords ? (
                <iframe
                  title="Google Maps"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  src={`https://maps.google.com/maps?q=${lat},${lon}&z=12&output=embed`}
                  allowFullScreen
                />
              ) : (
                <Typography color="text.secondary" textAlign="center" mt={4}>
                  { t('modal.noLocation')}
                </Typography>
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    </Modal>
  );
};

export default UserDetailModal;
