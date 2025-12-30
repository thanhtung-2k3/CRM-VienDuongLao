import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';
import { cuDanModel, type responseCuDan } from '../../../models/cudan.model';

type Props = {
  item: responseCuDan[];
  loading?: boolean;
  open: boolean;
  openForm: (open: boolean, item: responseCuDan) => void;
};

export default function DialogTableCuDan({ item, loading, open, openForm }: Props) {
  return (
    <Dialog
      maxWidth="md"
      open={open}
      onClose={() => {
        openForm(false, cuDanModel.init);
        // setCudan([]);
      }}
      aria-labelledby="delete-dialog-title"
      aria-describedby="delete-dialog-description"
    >
      <DialogTitle
        id="delete-dialog-title"
        sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'space-between' }}
      >
        Thông tin cư dân
      </DialogTitle>
      <DialogContent>
        <Table>
          <HeaderTable />
          <TableBody>
            {item.map((value, index) => (
              <ItemCuDan cuDan={value} key={index} />
            ))}
          </TableBody>
        </Table>
      </DialogContent>
    
    </Dialog>
  );
}

const ItemCuDan = ({ cuDan }: { cuDan: responseCuDan }) => (
  <TableRow hover tabIndex={0} style={{ cursor: 'pointer' }}>
    <TableCell component="th" scope="row">
      <Box
        sx={{
          gap: 2,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {cuDan.ho_va_ten}
      </Box>
    </TableCell>
    <TableCell component="th" scope="row">
      <Box
        sx={{
          gap: 2,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {cuDan.cccd}
      </Box>
    </TableCell>
    <TableCell component="th" scope="row">
      <Box
        sx={{
          gap: 2,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {cuDan.gioi_tinh}
      </Box>
    </TableCell>
  </TableRow>
);
const HeaderTable = () => (
  <TableHead>
    <TableRow
      style={{
        backgroundColor: 'darkgrey',
        borderTopLeftRadius: '5px',
        borderTopRightRadius: '5px',
      }}
    >
      <TableCell component="th" scope="row">
        <Box
          sx={{
            gap: 2,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          Họ và tên
        </Box>
      </TableCell>
      <TableCell component="th" scope="row">
        <Box
          sx={{
            gap: 2,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          Quan hệ
        </Box>
      </TableCell>
      <TableCell component="th" scope="row">
        <Box
          sx={{
            gap: 2,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          Số điện thoại
        </Box>
      </TableCell>
    </TableRow>
  </TableHead>
);
