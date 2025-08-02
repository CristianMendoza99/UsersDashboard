import { useAppStore } from "@store";
import { getUserList } from "@services";
import { useState, useEffect } from "react";
import { SelectChangeEvent } from "@mui/material";

export const useUserList = () => {
  const [page, setPage] = useState(1);
  const [resultsPerPage, setResultsPerPage] = useState(10);

  const [allUsers, setAllUsers] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("all");

  const setState = useAppStore(state => state.setState)

  const fetchUsers = async () => {
    setState({ loader: true })
    try {
      const response = await getUserList(page, resultsPerPage);
      console.log(response)
      const data = response.results;
      if (data && Array.isArray(data)) setState({ loader: false, data: data });
      setAllUsers(data);
      setUsers(data);
    } catch (error) {
      console.error("Error buscando usuarios:", error);
    } finally {
      setState({ loader: false })
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page, resultsPerPage]);

  const applyFilters = (searchValue: string, genderValue: string) => {
    const filtered = allUsers.filter((user) => {
      const fullName = `${user.name.first} ${user.name.last}`.toLowerCase();
      const matchesName = fullName.includes(searchValue.toLowerCase());
      const matchesGender = genderValue === "all" ? true : user.gender === genderValue;
      return matchesName && matchesGender;
    });
    setUsers(filtered);
  };

  return {
    page,
    resultsPerPage,
    users,
    search,
    gender,
    setPage,
    setResultsPerPage,
    setSearch,
    setGender,
    handleSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setSearch(value);
      applyFilters(value, gender);
    },
    handleGenderChange: (e: SelectChangeEvent) => {
      const value = e.target.value;
      setGender(value);
      applyFilters(search, value);
    },
    handleResultsPerPageChange: (e: SelectChangeEvent) => {
      setResultsPerPage(Number(e.target.value));
      setPage(1);
    },
  };
};
