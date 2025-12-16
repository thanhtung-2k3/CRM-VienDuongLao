import React, { useEffect } from 'react';
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Button,
  CircularProgress,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

type Props = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  itemName?: string;
  loading?: boolean;
};

const DeleteConfirmationDialog = ({
  open,
  onClose,
  onConfirm,
  itemName = 'mục này',
  loading = false,
}: Props) => (
  <Dialog
    open={open}
    onClose={onClose}
    aria-labelledby="delete-dialog-title"
    aria-describedby="delete-dialog-description"
  >
    <DialogTitle id="delete-dialog-title" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <DeleteIcon color="error" />
      Xóa
    </DialogTitle>

    <DialogContent>
      <DialogContentText id="delete-dialog-description">
        Bạn có muốn xóa <span style={{ fontWeight: 600 }}>{"'" + itemName + "'"} </span>ra khỏi danh
        sách không? Thao tác này có thể xóa vĩnh viễn dữ liệu
      </DialogContentText>
    </DialogContent>

    <DialogActions sx={{ padding: 2 }}>
      <Button onClick={onClose} color="primary" variant="outlined" disabled={loading}>
        Hủy
      </Button>
      <Button
        onClick={onConfirm}
        color="error"
        variant="contained"
        startIcon={loading ? <CircularProgress size={20} color="error" /> : <DeleteIcon />}
        autoFocus
        disabled={loading}
      >
        Xác nhận
      </Button>
    </DialogActions>
  </Dialog>
);

export default DeleteConfirmationDialog;
