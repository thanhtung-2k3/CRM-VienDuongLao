import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';
import { type responseNguoiThan } from '../../../models/nguoithan.model';
import { cuDanModel, type responseCuDan } from '../../../models/cudan.model';

type Props = {
  item: responseNguoiThan[];
  loading?: boolean;
  open: boolean;
  openForm: (open: boolean, item: responseCuDan) => void;
};

export default function DialogTableNguoiThan({ item, loading, open, openForm }: Props) {
  return (
    <Dialog
      maxWidth="md"
      open={open}
      onClose={() => {
        openForm(false, cuDanModel.init);
      }}
      aria-labelledby="delete-dialog-title"
      aria-describedby="delete-dialog-description"
    >
      <DialogTitle
        id="delete-dialog-title"
        sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'space-between' }}
      >
        Thông tin người thân
      </DialogTitle>
      <DialogContent>
        <Table>
          <HeaderTable />
          <TableBody>
            {item.map((value, index) => (
              <ItemNguoiThan nguoiThan={value} key={index} />
            ))}
          </TableBody>
        </Table>
      </DialogContent>
    
    </Dialog>
  );
}

const ItemNguoiThan = ({ nguoiThan }: { nguoiThan: responseNguoiThan }) => (
  <TableRow hover tabIndex={0} style={{ cursor: 'pointer' }}>
    <TableCell component="th" scope="row">
      <Box
        sx={{
          gap: 2,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {nguoiThan.ho_va_ten}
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
        {nguoiThan.moi_quan_he}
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
        {nguoiThan.so_dien_thoai}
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
