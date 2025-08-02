import { TextField, FormControl, InputLabel, Select, MenuItem } from "@mui/material";

interface Props {
  search: string;
  gender: string;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onGenderChange: (e: any) => void;
}

const Filters = ({ search, gender, onSearchChange, onGenderChange }: Props) => (
  <>
    <TextField
      label="Buscar por nombre"
      variant="outlined"
      size="small"
      value={search}
      onChange={onSearchChange}
    />

    <FormControl size="small" sx={{ minWidth: 120 }}>
      <InputLabel id="gender-select-label">Sexo</InputLabel>
      <Select
        labelId="gender-select-label"
        value={gender}
        onChange={onGenderChange}
        label="Sexo"
      >
        <MenuItem value="all">Todos</MenuItem>
        <MenuItem value="male">Masculino</MenuItem>
        <MenuItem value="female">Femenino</MenuItem>
      </Select>
    </FormControl>
  </>
);

export default Filters;
