import {
  Box,
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { nguoiThanApi } from '../../../apis/nguoiThan.api';
import { type responseNguoiThan } from '../../../models/nguoithan.model';
import { cuDanModel, type responseCuDan } from '../../../models/cudan.model';
import { useDebounce } from 'minimal-shared/hooks';
import { Label } from '../../label';

type Props = {
  item: responseNguoiThan[];
  loading?: boolean;
  onlyChoose?: boolean;
  open: boolean;
  openForm: (open: boolean, item: responseCuDan) => void;
  setValue: (item: responseNguoiThan, type: 'add' | 'reduce') => void;
};

export default function DialogFindTableNguoiThan({
  open,
  openForm,
  setValue,
  item,
  onlyChoose = false,
}: Props) {
  const [searchValue, setSearchValue] = useState('');
  const searchDebounce = useDebounce(searchValue, 500);
  const [nguoiThan, setNguoiThan] = useState<responseNguoiThan[]>([]);
  useEffect(() => {
    if (!open) return;
    nguoiThanApi.search(10, 1, searchDebounce).then((res) => {
      if (res.success) {
        setNguoiThan(res.data);
      }
    });
  }, [searchDebounce, open]);

  return (
    <Dialog
      sx={{ minHeight: '400px' }}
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
        Tìm thông tin người thân
        <Box>
          <TextField
            label="Mã người thân"
            name="ho_va_ten"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            fullWidth
            variant="outlined"
            size="small"
            sx={{ mb: 1 }}
          />
        </Box>
      </DialogTitle>
      <DialogContent>
        <Table>
          <HeaderTable />
          <TableBody>
            {nguoiThan.map((value, index) => (
              <ItemNguoiThan nguoiThan={value} item={item} key={index} setValue={setValue} onlyChoose={onlyChoose}/>
            ))}
          </TableBody>
        </Table>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={() => {
            openForm(false, cuDanModel.init);
          }}
          color="primary"
          variant="outlined"
        >
          Chọn
        </Button>
      </DialogActions>
    </Dialog>
  );
}

const ItemNguoiThan = ({
  nguoiThan,
  setValue,
  item,
  onlyChoose,
}: {
  nguoiThan: responseNguoiThan;
  item: responseNguoiThan[];
  setValue: (item: responseNguoiThan, type: 'add' | 'reduce') => void;
  onlyChoose: boolean;
}) => {
  const handlePhone = String(nguoiThan.so_dien_thoai).split('-');
  return (
    <TableRow
      hover
      tabIndex={0}
      style={{
        cursor: 'pointer',
        backgroundColor: item.some((value) => value.id != nguoiThan.id) ? '#e0e0e0' : 'white',
      }}
    >
      <TableCell component="th" scope="row">
        <Checkbox
          checked={item.some((value) => value.id == nguoiThan.id)}
          disabled={item.some((value) => value.id != nguoiThan.id)}
          onChange={(e) => {
            if (e.target.checked) {
              setValue(nguoiThan, 'add');
            } else {
              setValue(nguoiThan, 'reduce');
            }
          }}
        />
      </TableCell>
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
          {handlePhone[0]}{' '}
          {handlePhone.length - 1 != 0 ? <Label>{`+${handlePhone.length - 1}`}</Label> : ''}{' '}
        </Box>
      </TableCell>
    </TableRow>
  );
};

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
        <></>
      </TableCell>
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
      <TableCell component="th" scope="row">
        <Box
          sx={{
            gap: 2,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <></>
        </Box>
      </TableCell>
    </TableRow>
  </TableHead>
);
