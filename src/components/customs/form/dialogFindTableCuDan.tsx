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
import { cuDanModel, type responseCuDan } from '../../../models/cudan.model';
import { useDebounce } from 'minimal-shared/hooks';
import { cuDanApi } from '../../../apis/cuDan.api';
import { Label } from '../../label';

type Props = {
  item: responseCuDan[];
  loading?: boolean;
  open: boolean;
  openForm: (open: boolean, item: responseCuDan) => void;
  setValue: (item: responseCuDan, type: 'add' | 'reduce') => void;
  onlyChoose?: boolean;
};

export default function DialogFindTableCuDan({
  open,
  openForm,
  setValue,
  item,
  onlyChoose = true,
}: Props) {
  const [searchValue, setSearchValue] = useState('');
  const searchDebounce = useDebounce(searchValue, 500);
  const [cuDan, setCuDan] = useState<responseCuDan[]>([]);

  const handleClose = () => {
    setSearchValue('');
    setCuDan([]);
  };

  useEffect(() => {
    if (open) {
      cuDanApi.search(10, 1, searchDebounce).then((res) => {
        if (res.success) {
          setCuDan(res.data);
        }
      });
    }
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
        Tìm thông tin cư dân
        <Box>
          <TextField
            label="Mã cư dân"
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
          <HeaderTable onlyChoose={onlyChoose} />
          <TableBody>
            {cuDan.map((value, index) => (
              <ItemCuDan
                cuDan={value}
                item={item}
                key={index}
                setValue={setValue}
                onlyChoose={onlyChoose}
              />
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

const ItemCuDan = ({
  cuDan,
  setValue,
  item,
  onlyChoose,
}: {
  cuDan: responseCuDan;
  item: responseCuDan[];
  setValue: (item: responseCuDan, type: 'add' | 'reduce') => void;
  onlyChoose: boolean;
}) => {
  console.log('');
  return (
    <TableRow
      hover
      tabIndex={0}
      style={{
        cursor: 'pointer',
        backgroundColor: onlyChoose
          ? item.some((value) => value.id != cuDan.id)
            ? '#e0e0e0'
            : 'white'
          : item.some((value) => value.id != cuDan.id) || cuDan.tai_khoan.length > 0
            ? '#e0e0e0'
            : 'white',
      }}
    >
      <TableCell component="th" scope="row">
        <Checkbox
          checked={item.some((value) => value.id == cuDan.id)}
          disabled={
            onlyChoose
              ? item.some((value) => value.id != cuDan.id)
              : item.some((value) => value.id != cuDan.id) || cuDan.tai_khoan.length > 0
          }
          onChange={(e) => {
            if (e.target.checked) {
              setValue(cuDan, 'add');
            } else {
              setValue(cuDan, 'reduce');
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
          {cuDan.gioi_tinh}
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
          {cuDan.tinh_trang_o}
        </Box>
      </TableCell>
      {!onlyChoose && (
        <TableCell component="th" scope="row">
          <Box
            sx={{
              gap: 2,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Label color={cuDan.tai_khoan.length > 0 ? 'success' : 'error'}>
              {cuDan.tai_khoan.length > 0 ? 'Đã có' : 'Chưa có'}
            </Label>
          </Box>
        </TableCell>
      )}
    </TableRow>
  );
};

const HeaderTable = ({ onlyChoose }: { onlyChoose: boolean }) => (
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
          Giới tính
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
          Tình trạng ở
        </Box>
      </TableCell>

      {!onlyChoose && (
        <TableCell component="th" scope="row">
          <Box
            sx={{
              gap: 2,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            Tài khoản
          </Box>
        </TableCell>
      )}
    </TableRow>
  </TableHead>
);
