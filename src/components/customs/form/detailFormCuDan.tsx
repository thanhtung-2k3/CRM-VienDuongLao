import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import type { responseCuDan, updateCuDan } from '../../../models/cudan.model';
import { cuDanModel, gioiTinh, tinhTranO } from '../../../models/cudan.model';
import { convert_FormData, toTitleCase } from '../../../utils/form_data';
import { cuDanApi } from '../../../apis/cuDan.api';
import { toastMessage } from '../toast/toast';
import DialogTableNguoiThan from './dialogTableNguoiThan';
import DialogFindTableNguoiThan from './dialogFindTableNguoiThan';
import type { responseNguoiThan } from '../../../models/nguoithan.model';
import { nguoiThanApi } from '../../../apis/nguoiThan.api';
import { fGetAge } from '../../../utils/format-time';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';

type Props = {
  item: responseCuDan;
  loading?: boolean;
  open: boolean;
  openForm: (open: boolean, item: responseCuDan) => void;
  reload?: () => void;
};

export default function DetailFormCuDan({
  item,
  loading,
  open,
  openForm,
  reload = () => {},
}: Props) {
  const defaultImage = 'https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png';

  const [formData_cuDan, setFormData_cuDan] = useState<updateCuDan>({});
  const [nguoiThan, setNguoiThan] = useState<responseNguoiThan[]>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [data, setData] = useState<responseCuDan>(item);
  const [editState, setEditState] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);

  const [openDetailDialogNguoiThan, setOpenDetailDialogNguoiThan] = useState({
    state: false,
    itemName: '',
    idItem: '',
  });
  const [openDialogFindNguoiThan, setOpenopenDialogFindNguoiThan] = useState({
    state: false,
    itemName: '',
    idItem: '',
  });

  const handleClose = () => {
    setNguoiThan([]);
    setFormData_cuDan({});
    setEditState(false);
  };

  const handleChange_CuDan = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData_cuDan((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const submitUpdate = () => {
    setUpdateLoading(true);
    if ((editState && Object.keys(formData_cuDan).length != 0) || nguoiThan.length != 0) {
      const danhSachNguoiThan = () => {
        let list = '';
        nguoiThan.forEach((value) => {
          list += `${value.ma_nguoi_than},`;
        });
        const index = list.lastIndexOf(',');
        return list.substring(0, index);
      };
      let dataBody: FormData | { [key: string]: any };
      if (!formData_cuDan.anh_chan_dung) {
        dataBody = { ...formData_cuDan };

        if (formData_cuDan.ngay_sinh) {
          dataBody = { ...dataBody, tuoi: fGetAge(formData_cuDan.ngay_sinh) };
        }

        if (nguoiThan.length > 0) {
          dataBody = { ...dataBody, ma_nguoi_than: danhSachNguoiThan() };
        }
      } else {
        dataBody = convert_FormData({
          ...formData_cuDan,
        });

        if (formData_cuDan.ngay_sinh) {
          dataBody.append('tuoi', fGetAge(formData_cuDan.ngay_sinh));
        }

        if (nguoiThan.length >= 0) {
          dataBody.append('ma_nguoi_than', danhSachNguoiThan());
        }
      }

      cuDanApi
        .update({
          id: item.id,
          body: dataBody,
          type: formData_cuDan.anh_chan_dung != undefined ? 'file' : 'json',
        })
        .then((res) => {
          if (res.success) {
            toastMessage({ message: res.message, type: 'success' });
            openForm(false, cuDanModel.init);
            reload();
          } else {
            toastMessage({ message: res.message, type: 'error' });
          }
        })
        .finally(() => {
          handleClose();
          setUpdateLoading(false);
        });
    }
  };

  useEffect(() => {
    if (open) {
      for (let index = 0; index < item.ma_nguoi_than.length; index++) {
        nguoiThanApi.getId(item.ma_nguoi_than[index].id).then((res) => {
          if (res.success) {
            setNguoiThan((pre) => [...pre, res.data]);
          }
        });
      }
    }
  }, [open, item]);

  return (
    <>
      <Dialog
        maxWidth="md"
        open={open}
        onClose={() => {
          openForm(false, cuDanModel.init);
          handleClose();
        }}
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-description"
      >
        <DialogTitle
          id="delete-dialog-title"
          sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'space-between' }}
        >
          Thông tin {data.ho_va_ten}
          <Box display="flex">
            {!editState && (
              <Button
                sx={{ marginRight: '5px' }}
                onClick={() =>
                  setOpenDetailDialogNguoiThan({
                    state: true,
                    itemName: item.ho_va_ten,
                    idItem: item.id,
                  })
                }
                color="primary"
                variant="outlined"
                disabled={loading}
              >
                Xem người thân
              </Button>
            )}
            {editState && (
              <Button
                sx={{ marginRight: '5px' }}
                onClick={() => {
                  setOpenopenDialogFindNguoiThan({ state: true, itemName: '', idItem: '' });
                }}
                color="primary"
                variant="outlined"
              >
                Người thân
              </Button>
            )}

            <Button
              onClick={() => {
                setEditState((pre) => !pre);
                setData(item);
                setFormData_cuDan({});
              }}
              color="primary"
              variant={editState ? 'contained' : 'outlined'}
              disabled={loading}
            >
              Chỉnh sửa
            </Button>
          </Box>
        </DialogTitle>

        <DialogContent>
          <DialogContentText id="delete-dialog-description">
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid size={4}>
                <div style={{ marginTop: '5%', textAlign: 'center' }}>
                  <img
                    src={
                      formData_cuDan.anh_chan_dung && formData_cuDan.anh_chan_dung instanceof File
                        ? URL.createObjectURL(formData_cuDan.anh_chan_dung)
                        : String(data.anh_chan_dung) || defaultImage
                    }
                    alt="create user"
                    style={{
                      width: '100%',
                      borderRadius: '8px',
                      maxHeight: '350px',
                      objectFit: 'cover',
                    }}
                  />
                </div>
                {editState && (
                  <Grid size={12} marginTop={2}>
                    <Button
                      variant="outlined"
                      component="label"
                      fullWidth
                      disabled={updateLoading}
                      onClick={() => fileInputRef.current?.click()}
                      sx={{
                        flexGrow: 1,
                        padding: '6px 8px',
                        borderColor: 'divider',
                        color: 'primary.main',
                      }}
                    >
                      Tải lên cư dân
                    </Button>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      style={{ display: 'none' }}
                      ref={fileInputRef}
                      onChange={(e) => {
                        if (e.target.files) {
                          setFormData_cuDan({
                            ...formData_cuDan,
                            anh_chan_dung: e.target.files[0],
                          });
                        }
                      }}
                    />
                  </Grid>
                )}
              </Grid>
              <Grid size={8}>
                <Box component="form" onSubmit={() => {}} noValidate>
                  <Grid container spacing={2} sx={{ mt: 1 }}>
                    <Grid size={6}>
                      <TextField
                        required
                        label="Tên cư dân"
                        name="ho_va_ten"
                        value={toTitleCase(data.ho_va_ten)}
                        onChange={handleChange_CuDan}
                        fullWidth
                        variant="outlined"
                        disabled={!editState || updateLoading}
                        size="small"
                        sx={{ mb: 2 }}
                      />
                    </Grid>
                    <Grid size={6}>
                      <TextField
                        required
                        label="CMND/CCCD"
                        name="cccd"
                        value={data.cccd}
                        onChange={handleChange_CuDan}
                        fullWidth
                        variant="outlined"
                        size="small"
                        type="number"
                        disabled={!editState || updateLoading}
                        aria-required
                        sx={{ mb: 2 }}
                      />
                    </Grid>

                    <Grid size={6}>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                          disabled={!editState || updateLoading}
                          slotProps={{
                            textField: {
                              size: 'small',
                              sx: {
                                '& .MuiInputBase-root': {
                                  height: '40px',
                                },
                                '& .MuiInputLabel-root': {
                                  lineHeight: '1.43em',
                                },
                              },
                            },
                          }}
                          label="Ngày sinh"
                          format="DD-MM-YYYY"
                          value={data.ngay_sinh ? dayjs(data.ngay_sinh) : null}
                          onChange={(newvalue) => {
                            setFormData_cuDan({
                              ...formData_cuDan,
                              ngay_sinh: newvalue != null ? newvalue.format('YYYY-MM-DD') : null,
                            });
                            setData({
                              ...data,
                              ngay_sinh: newvalue != null ? newvalue.format('YYYY-MM-DD') : '',
                            });
                          }}
                        />
                      </LocalizationProvider>
                    </Grid>

                    <Grid size={6}>
                      <FormControl fullWidth sx={{}}>
                        <InputLabel id="role-select-label">Giới Tính</InputLabel>
                        <Select
                          variant="outlined"
                          size="small"
                          required
                          labelId="role-select-label"
                          id="gioi_tinh-select"
                          name="gioi_tinh"
                          value={data.gioi_tinh}
                          disabled={!editState || updateLoading}
                          label="Giới Tính"
                          onChange={(e) => {
                            setFormData_cuDan({ ...formData_cuDan, gioi_tinh: e.target.value });
                            setData({ ...data, gioi_tinh: e.target.value });
                          }}
                        >
                          {gioiTinh.map((value, i) => (
                            <MenuItem key={i} value={value.id}>
                              {value.name}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>

                    <Grid size={6}>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                          disabled={!editState || updateLoading}
                          slotProps={{
                            textField: {
                              size: 'small',
                              sx: {
                                '& .MuiInputBase-root': {
                                  height: '40px',
                                },
                                '& .MuiInputLabel-root': {
                                  lineHeight: '1.43em',
                                },
                              },
                            },
                          }}
                          label="Ngày bắt đầu"
                          format="DD-MM-YYYY"
                          value={data.ngay_bat_dau ? dayjs(data.ngay_bat_dau) : null}
                          onChange={(newvalue) => {
                            setFormData_cuDan({
                              ...formData_cuDan,
                              ngay_bat_dau: newvalue != null ? newvalue.format('YYYY-MM-DD') : null,
                            });
                            setData({
                              ...data,
                              ngay_bat_dau: newvalue != null ? newvalue.format('YYYY-MM-DD') : '',
                            });
                          }}
                        />
                      </LocalizationProvider>
                    </Grid>

                    <Grid size={6}>
                      <FormControl fullWidth sx={{}}>
                        <InputLabel id="role-select-label">Tình trạng ở</InputLabel>
                        <Select
                          variant="outlined"
                          size="small"
                          required
                          labelId="role-select-label"
                          id="gioi_tinh-select"
                          name="gioi_tinh"
                          value={data.tinh_trang_o}
                          disabled={!editState || updateLoading}
                          label="Tình trạng ở"
                          onChange={(e) => {
                            setFormData_cuDan({ ...formData_cuDan, tinh_trang_o: e.target.value });
                            setData({ ...data, tinh_trang_o: e.target.value });
                          }}
                        >
                          {tinhTranO.map((value, i) => (
                            <MenuItem key={i} value={value.id}>
                              {value.name}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>

                    <Grid size={12}>
                      <TextField
                        required
                        label=" Đia Chỉ"
                        name="dia_chi"
                        value={data.dia_chi}
                        onChange={handleChange_CuDan}
                        fullWidth
                        disabled={!editState || updateLoading}
                        variant="outlined"
                        size="small"
                        sx={{ mb: 2 }}
                      />
                    </Grid>

                    <Grid size={12}>
                      <TextField
                        required
                        label="Tình trạng sức khỏe"
                        name="tinh_trang_suc_khoe"
                        value={data.tinh_trang_suc_khoe}
                        onChange={handleChange_CuDan}
                        fullWidth
                        variant="outlined"
                        disabled={!editState || updateLoading}
                        size="small"
                        multiline
                        rows={4}
                        sx={{ mb: 2 }}
                      />
                    </Grid>
                  </Grid>
                </Box>
              </Grid>
            </Grid>
          </DialogContentText>
        </DialogContent>

        <DialogActions sx={{ padding: 2 }}>
          <Button
            onClick={() => {
              openForm(false, cuDanModel.init);
              handleClose();
            }}
            color="primary"
            variant="outlined"
            disabled={loading}
          >
            {editState && Object.keys(formData_cuDan).length != 0 ? 'Hủy' : 'Đóng'}
          </Button>

          {editState && (
            <Button
              onClick={() => {
                submitUpdate();
              }}
              disabled={updateLoading}
              color="primary"
              variant={loading ? 'outlined' : 'contained'}
              startIcon={loading && <CircularProgress size={20} color="info" />}
            >
              Xác nhận
            </Button>
          )}
        </DialogActions> 
      </Dialog>
      <DialogTableNguoiThan
        open={openDetailDialogNguoiThan.state}
        item={nguoiThan}
        openForm={() => setOpenDetailDialogNguoiThan({ state: false, itemName: '', idItem: '' })}
      />
      <DialogFindTableNguoiThan
        open={openDialogFindNguoiThan.state}
        openForm={() => setOpenopenDialogFindNguoiThan({ state: false, itemName: '', idItem: '' })}
        setValue={(value1: responseNguoiThan, type: 'add' | 'reduce') =>
          type == 'add'
            ? setNguoiThan([...nguoiThan, value1])
            : setNguoiThan(nguoiThan.filter((value) => value.id != value1.id))
        }
        item={nguoiThan}
      />
    </>
  );
}
