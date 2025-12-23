import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { Iconify } from '../../iconify';
import { nguoiThanApi } from '../../../apis/nguoiThan.api';
import { nguoiThanModel, type responseNguoiThan } from '../../../models/nguoithan.model';
import { cuDanModel, type responseCuDan } from '../../../models/cudan.model';

type Props = {
  item: responseCuDan;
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
            {item.ma_nguoi_than.map((value, index) => (
              <ItemNguoiThan id={value.id} key={index} />
            ))}
          </TableBody>
        </Table>
      </DialogContent>
    </Dialog>
  );
}

const ItemNguoiThan = ({ id }: { id: string | number }) => {
  const [nguoiThan, setNguoiThan] = useState<responseNguoiThan>(nguoiThanModel.init);
  useEffect(() => {
    nguoiThanApi.getId(id).then((res) => {
      if (res.success) {
        setNguoiThan(res.data);
      }
    });
  }, [id]);

  return (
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
      <TableCell align="right">
        <IconButton onClick={() => {}}>
          <Iconify icon="eva:more-vertical-fill" />
        </IconButton>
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