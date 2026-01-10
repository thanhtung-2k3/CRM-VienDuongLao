import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Grid,
  IconButton,
  InputAdornment,
  TextField,
} from '@mui/material';
import React, { useState } from 'react';
import {
  type responseTaiKhoan,
  taiKhoanModel,
  type updatePassword,
} from '../../../models/taiKhoan.model';
import { Iconify } from '../../iconify';
import { taiKhoanApi } from '../../../apis/taiKhoan.api';
import { toastMessage } from '../toast/toast';
import { type RootState } from '../../../hook/redux/store';
import { useSelector } from 'react-redux';
import { useLocation, useParams, useSearchParams } from 'react-router-dom';
import { useRouter } from '../../../routes/hooks';
import { ValidationPassword } from '../../../utils/validate_form/password.validate';

type Props = {
  item: responseTaiKhoan;
  loading?: boolean;
  open: boolean;
  openForm: (open: boolean, item: responseTaiKhoan) => void;
};

export default function UpdatePassword({ item, loading, open, openForm }: Props) {
  const [data, setData] = useState<responseTaiKhoan>(item);
  const [showNewPassword, setNewShowPassword] = useState(false);
  const [showCofnigPassword, setshowCofnigPassword] = useState(false);
  const [formdata, setFormdata] = useState<updatePassword>(taiKhoanModel.updatePassword);
  const stateLogin = useSelector((state: RootState) => state.Oauth);
  const [searchParams] = useSearchParams();
    const router = useRouter();
  

  const Submit = () => {


    const error = ValidationPassword(formdata);
    if (error.state) {
      const keys = Object.keys(error);
        toastMessage({ type: 'error', message: error[keys[1]].toString() });
        return;
      }
      

    if (stateLogin.user.role == 'Admin') {
      taiKhoanApi
        .updatePassword(formdata, item.id)
        .then((res) => {
          if (res.message) {
            toastMessage({ type: 'success', message: res.message });
          } else {
            toastMessage({ type: 'error', message: res.message });
          }
        })
        .finally(() => {
          openForm(false, taiKhoanModel.init);
        });
    } else {
      const token = searchParams.get('token');
      if (token != null) {
        taiKhoanApi.updatePasswordUser(formdata, token)
        .then((res) => {
          if (res.success) {
            toastMessage({ type: 'success', message: res.message });
            router.replace('/sign-in')
          } else {
            toastMessage({ type: 'error', message: res.message });
          }
        });
      } else {
        toastMessage({ type: 'error', message: 'Không tìm thấy mã xác thực' });
      }
    }
  };
  return (
    <Dialog
      open={open}
      onClose={() => {
        openForm(false, taiKhoanModel.init);
      }}
      aria-labelledby="delete-dialog-title"
      aria-describedby="delete-dialog-description"
    >
      <DialogTitle
        id="delete-dialog-title"
        sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'space-between' }}
      >
        <h4>Thông tin mật khẩu của {data.first_name + " " + data.last_name}</h4>
      </DialogTitle>
      <DialogContent style={{ overflow: 'hidden' }}>
        <DialogContentText id="delete-dialog-description">
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid size={12}>
              <TextField
                required
                label=" Mật khẩu mới"
                name="new_password"
                value={formdata.new_password}
                onChange={(e) => setFormdata({ ...formdata, new_password: e.target.value })}
                fullWidth
                variant="outlined"
                size="small"
                sx={{ mb: 2 }}
                type={showNewPassword ? 'text' : 'password'}
                slotProps={{
                  inputLabel: { shrink: true },
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setNewShowPassword(!showNewPassword)} edge="end">
                          <Iconify
                            icon={showNewPassword ? 'solar:eye-bold' : 'solar:eye-closed-bold'}
                          />
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
              />
            </Grid>
            <Grid size={12}>
              <TextField
                required
                label="Xác nhận mật khẩu"
                name="new_password"
                value={formdata.confirm_new_password}
                onChange={(e) => setFormdata({ ...formdata, confirm_new_password: e.target.value })}
                fullWidth
                variant="outlined"
                size="small"
                type={showCofnigPassword ? 'text' : 'password'}
                slotProps={{
                  inputLabel: { shrink: true },
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setshowCofnigPassword(!showCofnigPassword)}
                          edge="end"
                        >
                          <Iconify
                            icon={showCofnigPassword ? 'solar:eye-bold' : 'solar:eye-closed-bold'}
                          />
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
                sx={{ mb: 2 }}
              />
            </Grid>
          </Grid>
        </DialogContentText>
      </DialogContent>
      <DialogActions sx={{ padding: 2 }}>
        <Button
          onClick={() => {
            openForm(false, taiKhoanModel.init);
          }}
          color="error"
          variant="outlined"
        >
          Hủy
        </Button>
        <Button
          onClick={() => {
            Submit();
          }}
          color="primary"
          variant="outlined"
        >
          Xác nhận
        </Button>
      </DialogActions>
    </Dialog>
  );
}
