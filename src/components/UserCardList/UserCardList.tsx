import { Box, CircularProgress, Typography } from "@mui/material";
import UserDetailModal from "./modals/UserDetailModal";
import UserCard from "../UserCard";
import Filters from "../utils/Filters";
import PaginationControls from "../utils/PaginationControls";
import { useUserList } from "./hooks/useUserList";
import { useState } from "react";
import { useAppStore } from "@store";
import { useTranslation } from "react-i18next";

const UserCardList = () => {
  const {
    page,
    resultsPerPage,
    users,   
    search,
    gender,
    setPage,
    handleGenderChange,
    handleSearchChange,
    handleResultsPerPageChange,
  } = useUserList();
  const {t} = useTranslation();
  const loader = useAppStore(state => state.loader)
  const [selectedUser, setSelectedUser] = useState<any | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleCardClick = (user: any) => {
    setSelectedUser(user);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedUser(null);
    setModalOpen(false);
  };

  return (
    <>
      <UserDetailModal open={modalOpen} onClose={handleCloseModal} user={selectedUser} />

      <Box px={2} py={4}>
        <Box display="flex" justifyContent="center" flexWrap="wrap" gap={2} mb={3}>
          <Filters
            search={search}
            gender={gender}
            onSearchChange={handleSearchChange}
            onGenderChange={handleGenderChange}
          />
        </Box>

        <Box
          display="grid"
          gridTemplateColumns={{
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)",
            lg: "repeat(4, 1fr)",
            xl: "repeat(5, 1fr)",
          }}
          gap={2}
          justifyItems="center"
        >
          {loader ? (
            <Box gridColumn="1 / -1" textAlign="center">
              <CircularProgress />
            </Box>
          ) : users.length > 0 ? (
            users.map((user, index) => (
              <UserCard key={index} user={user} onClick={() => handleCardClick(user)} />
            ))
          ) : (
            <Box gridColumn="1 / -1" textAlign="center">
              <Typography>{ t('card.noUsers')}</Typography>
            </Box>
          )}
        </Box>

        <PaginationControls
          page={page}
          resultsPerPage={resultsPerPage}
          onPageChange={(_, val) => setPage(val)}
          onResultsChange={handleResultsPerPageChange}
        />
      </Box>
    </>
  );
};

export default UserCardList;
