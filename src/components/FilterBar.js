import { MenuItem, Select, TextField, Button } from "@mui/material";

const FilterBar = ({ type, setType, page, setPage, limit, setLimit, onApply }) => {
  return (
    <div style={{ display: "flex", gap: "1rem", margin: "1rem 0" }}>
      <Select value={type} onChange={(e) => setType(e.target.value)} displayEmpty>
        <MenuItem value="">All</MenuItem>
        <MenuItem value="Event">Event</MenuItem>
        <MenuItem value="Result">Result</MenuItem>
        <MenuItem value="Placement">Placement</MenuItem>
      </Select>

      <TextField
        label="Limit"
        type="number"
        value={limit}
        onChange={(e) => setLimit(e.target.value)}
        size="small"
        style={{ width: 100 }}
      />

      <TextField
        label="Page"
        type="number"
        value={page}
        onChange={(e) => setPage(e.target.value)}
        size="small"
        style={{ width: 100 }}
      />

      <Button variant="contained" onClick={onApply}>
        Apply
      </Button>
    </div>
  );
};

export default FilterBar;
