import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormControl,
  Grid,
  ImageList,
  ImageListItem,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from '@mui/material';
import React, { useState } from 'react';
import {
  type updateBaoCao,
  type responseBaoCao,
  baoCaonModel,
  statusBaoCao,
} from '../../../models/baocao.model';

type Props = {
  item: responseBaoCao;
  loading?: boolean;
  open: boolean;
  openForm: (open: boolean, item: responseBaoCao) => void;
};

export default function DetailFormBaoCao({ item, loading, open, openForm }: Props) {
  const [editState, setEditState] = useState(false);
  const [formData, setFormData] = useState<updateBaoCao>({});
  const [data, setData] = useState<responseBaoCao>(item);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  return (
    <Dialog
      open={open}
      onClose={() => {
        openForm(false, baoCaonModel.init);
      }}
      aria-labelledby="delete-dialog-title"
      aria-describedby="delete-dialog-description"
    >
      <DialogTitle
        id="delete-dialog-title"
        sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'space-between' }}
      >
        <h4>Thông tin tài khoản {item.ten_cu_dan}</h4>
        <Button
          onClick={() => {
            setEditState((pre) => !pre);
            setFormData({});
          }}
          color="primary"
          variant="outlined"
          //   disabled={loading}
        >
          Chỉnh sửa
        </Button>
      </DialogTitle>
      <DialogContent style={{ overflow: 'hidden' }}>
        <DialogContentText id="delete-dialog-description">
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid size={6}>
                <TextField
                  required
                  label="Tên cư dân"
                  name="ten_cu_dan"
                  value={data.ten_cu_dan}
                  onChange={handleChange}
                  fullWidth
                  variant="outlined"
                  disabled={!editState}
                  size="small"
                  sx={{ mb: 2 }}
                />
              </Grid>

              <Grid size={6}>
                <TextField
                  label="Ngày báo cáo"
                  name="ngay_chup_bao_cao"
                  value={data.ngay_chup_bao_cao}
                  onChange={handleChange}
                  fullWidth
                  type="date"
                  variant="outlined"
                  disabled={!editState}
                  size="small"
                  sx={{ mb: 2 }}
                />
              </Grid>

              <Grid size={6}>
                <FormControl fullWidth sx={{}}>
                  <InputLabel id="role-select-label"> Loại báo cáo</InputLabel>
                  <Select
                    variant="outlined"
                    size="small"
                    required
                    labelId="role-select-label"
                    id="gioi_tinh-select"
                    name="loai_bao_cao"
                    value={data.loai_bao_cao}
                    defaultValue="Hằng ngày"
                    disabled={!editState}
                    label="Loại báo cáo"
                    onChange={(e) => {
                        console.log(e.target.value)
                      setFormData({
                        ...formData,
                        loai_bao_cao: e.target.value as 'Hằng ngày' | 'Hằng tuần' | 'Hằng tháng',
                      });
                      setData({
                        ...data,
                        loai_bao_cao: e.target.value as 'Hằng ngày' | 'Hằng tuần' | 'Hằng tháng',
                      });
                    }}
                  >
                    {statusBaoCao.map((value, i) => (
                      <MenuItem key={value + i} value={value}>
                        {value}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid size={12}>
                <ImageList sx={{ width: "100%", height: 250 }} cols={3} rowHeight={164}>
                  {item.anh_bao_cao != null && item.anh_bao_cao.map((value, i) => (
                    <ImageListItem key={value + i} >
                      <img
                        srcSet={`${value}?w=164&h=164&fit=crop&auto=format&dpr=2 2x`}
                        src={`${value}?w=164&h=164&fit=crop&auto=format`}
                        alt={item.ma_cu_dan + i}
                        loading="lazy"
                        style={{borderRadius: "5px"}}
                      />
                    </ImageListItem>
                  ))}
                </ImageList>
            
              </Grid>
            </Grid>
          </Grid>
        </DialogContentText>
      </DialogContent>
      <DialogActions sx={{ padding: 2 }}>
        <Button
          onClick={() => {
            openForm(false, baoCaonModel.init);
            setFormData({});
          }}
          color="primary"
          variant="outlined"
        >
          Đóng
        </Button>

        {editState && (
          <Button
            onClick={() => {
              //   submitUpdate();
            }}
            color="primary"
            variant="outlined"
            disabled={!editState && Object.keys(formData).length != 0}
          >
            Xác nhận
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
