import { Box, Pagination, Select, MenuItem, FormControl, InputLabel } from "@mui/material";

interface Props {
  page: number;
  resultsPerPage: number;
  onPageChange: (e: any, value: number) => void;
  onResultsChange: (e: any) => void;
}

const PaginationControls = ({ page, resultsPerPage, onPageChange, onResultsChange }: Props) => (
  <Box mt={4} display="flex" justifyContent="center" flexWrap="wrap" alignItems="center" gap={3}>
    <FormControl size="small" sx={{ minWidth: 120 }}>
      <InputLabel id="results-select-label">Registros</InputLabel>
      <Select
        labelId="results-select-label"
        value={resultsPerPage.toString()}
        onChange={onResultsChange}
        label="Registros"
      >
        <MenuItem value="10">10</MenuItem>
        <MenuItem value="20">20</MenuItem>
        <MenuItem value="30">30</MenuItem>
      </Select>
    </FormControl>

    <Pagination count={10} page={page} onChange={onPageChange} color="primary" />
  </Box>
);

export default PaginationControls;
