import type { TableRowProps } from '@mui/material/TableRow';
import { memo } from 'react';

import Box from '@mui/material/Box';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Typography from '@mui/material/Typography';
import Progress from '../components/customs/progress/progress';


type TableNoDataProps = TableRowProps & {
  searchQuery: string;
};

export const TableNoData = memo(function TableNoData({ searchQuery, ...other }: TableNoDataProps) {
  return (
    <TableRow {...other}>
      <TableCell align="center" colSpan={7}>
        <Box sx={{ py: 15, textAlign: 'center' }}>
          <Typography variant="h6" sx={{ mb: 1 }}>
            Không tìm thấy 
          </Typography>

          <Typography variant="body2">
            Không tìm thấy kết quả nào giống với &nbsp;
            <strong>&quot;{searchQuery}&quot;</strong>.
            <br /> Hãy thử kiểm tra lỗi chính tả hoặc sử dụng từ ngữ đầy đủ.
          </Typography>
        </Box>
      </TableCell>
    </TableRow>
  );
});


export const TableLoading = memo(function TableLoading({loading, ...other}:{loading:boolean}) {
  return (
    <TableRow {...other}>
      <TableCell align="center" colSpan={7}>
        <Box sx={{ py: 15, textAlign: 'center' }} display="flex" alignItems="center" justifyContent="center">
          <Progress/>
        </Box>
      </TableCell>
    </TableRow>
  );
});
