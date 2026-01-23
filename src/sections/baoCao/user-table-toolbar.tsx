import Tooltip from '@mui/material/Tooltip';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputAdornment from '@mui/material/InputAdornment';

import { Iconify } from '../../components/iconify';
import { Box, Button } from '@mui/material';

// ----------------------------------------------------------------------

type UserTableToolbarProps = {
  numSelected: number;
  filterName: string;
  searchValue: string;
  OpenForm: () => void;
  onFilterName: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleSearch: (value: string) => void;
};

export function UserTableToolbar({
  numSelected,
  filterName,
  onFilterName,
  OpenForm,
  handleSearch,
  searchValue,
}: UserTableToolbarProps) {
  return (
    <Toolbar
      sx={{
        height: 70,
        display: 'flex',
        justifyContent: 'space-between',
        p: (theme) => theme.spacing(0, 1, 0, 3),
        ...(numSelected > 0 && {
          color: 'primary.main',
          bgcolor: 'primary.lighter',
        }),
      }}
    >
      {numSelected > 0 ? (
        <Typography component="div" variant="subtitle1">
          {numSelected} selected
        </Typography>
      ) : (
        <Box display="flex" gap={1}>
          <OutlinedInput
            fullWidth
            style={{ height: '40px' }}
            value={searchValue}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Tìm tài khoản..."
            startAdornment={
              <InputAdornment position="start">
                <Iconify width={20} icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
              </InputAdornment>
            }
            sx={{ maxWidth: 320 }}
          />
          <Box>
            {numSelected > 0 ? (
              <Tooltip title="Delete">
                <IconButton>
                  <Iconify icon="solar:trash-bin-trash-bold" />
                </IconButton>
              </Tooltip>
            ) : (
              <Tooltip title="Filter list">
                <IconButton>
                  <Iconify icon="ic:round-filter-list" />
                </IconButton>
              </Tooltip>
            )}
          </Box>
        </Box>
      )}
      <Box display='flex' gap={2}>
        <Button
          variant="contained"
          color="inherit"
          startIcon={<Iconify icon="mingcute:add-line" />}
          // onClick={OpenForm}
        >
          Xuất báo cáo
        </Button>

        <Button
          variant="contained"
          color="inherit"
          startIcon={<Iconify icon="mingcute:add-line" />}
          onClick={OpenForm}
        >
          Thêm báo cáo
        </Button>
      </Box>
    </Toolbar>
  );
}
