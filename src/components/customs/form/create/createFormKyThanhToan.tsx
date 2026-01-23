import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  Grid,
  MenuItem,
  Select,
  TextField,
  Typography,
} from '@mui/material';
import { type FormEvent, useCallback, useState } from 'react';
import { type responseCuDan } from '../../../../models/cudan.model';
import DialogFindTableCuDan from '../dialogFindTableCuDan';
import { KyDongPhiApi } from '../../../../apis/kyDongPhiApi.api';
import { type createAllKyDongPhi, type createKyDongPhi } from '../../../../models/kyDongPhi.model';
import { toastMessage } from '../../toast/toast';
import dayjs from 'dayjs';
import { fGetAllMonth, fGetAllYear } from '../../../../utils/format-time';
import { kyThanhToanCreateValidate } from '../../../../utils/validate_form/kyThanhToan.valiadate';

type Props = {
  open: boolean;
  handleClose: () => void;
  reload?: () => void;
};

export default function CreateFormKyThanhToan({ open, handleClose, reload = () => {} }: Props) {
  const [togoForm, setTogoForm] = useState(false);
  const [currentCuDan, setCurrentCuDan] = useState<responseCuDan[]>([]);
  const [selectDay, setSelectDay] = useState({ month: dayjs().month(), year: dayjs().year() });

  const [dialogFindCuDan, setDialogFindCuDan] = useState({
    state: false,
    itemName: '',
    idItem: '',
  });
  const openFindDialog = useCallback(
    () => setDialogFindCuDan({ state: true, itemName: 'Cư dân', idItem: '' }),
    []
  );
  const closeFindDialog = useCallback(
    () => setDialogFindCuDan({ state: false, itemName: '', idItem: '' }),
    []
  );

  const Close = useCallback(() => {
    handleClose();
    setCurrentCuDan([]);
    setTogoForm(false);
    setSelectDay({ month: dayjs().month(), year: dayjs().year() });
  }, [handleClose]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (togoForm) {
      const checkErrors = kyThanhToanCreateValidate({
        thang: 'T' + (selectDay.month + 1 < 10 ? `0${selectDay.month + 1}` : selectDay.month + 1),
        nam: selectDay.year,
        ma_cu_dan: currentCuDan[0].ma_cu_dan,
      });
      if(checkErrors.state){
        const keys = Object.keys(checkErrors)
        console.log(checkErrors[keys[1]])
        // toastMessage({type:"error", message:checkErrors[keys[1]]})
      }
    }

    if (selectDay) {
      const result = togoForm
        ? KyDongPhiApi.create({
            thang:
              'T' + (selectDay.month + 1 < 10 ? `0${selectDay.month + 1}` : selectDay.month + 1),
            nam: selectDay.year,
            ma_cu_dan: currentCuDan[0].ma_cu_dan,
          } as createKyDongPhi)
        : KyDongPhiApi.createAll({
            thang:
              'T' + (selectDay.month + 1 < 10 ? `0${selectDay.month + 1}` : selectDay.month + 1),
            nam: selectDay.year,
          } as createAllKyDongPhi);

      result.then((res) => {
        if (res.success) {
          toastMessage({ type: 'success', message: res.message });
          reload();
          Close();
        } else {
          toastMessage({ type: 'error', message: res.message });
        }
      });
    }
  };

  return (
    <Dialog open={open} onClose={Close} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit}>
        <DialogTitle sx={{ fontWeight: 'bold', borderBottom: '1px solid #eee' }}>
          Tạo kỳ thanh toán
        </DialogTitle>

        <DialogContent sx={{ mt: 2 }}>
          <Grid container spacing={3} alignItems="center">
            <Grid size={4}>
              <Typography variant="body1" fontWeight="500">
                Đối tượng:
              </Typography>
            </Grid>
            <Grid size={8}>
              <FormControl fullWidth>
                <Select
                  variant="outlined"
                  size="small"
                  labelId="role-select-label"
                  name="doiTuong"
                  defaultValue="Tất cả"
                  onChange={(e) => setTogoForm(e.target.value == 'Tất cả' ? false : true)}
                >
                  {['Tất cả', 'Cá nhân'].map((value, i) => (
                    <MenuItem key={i} value={value}>
                      {value}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid size={4}>
              <Typography variant="body1" fontWeight="500">
                Chọn tháng/năm:
              </Typography>
            </Grid>
            <Grid size={8}>
              <Box display="flex" gap={2}>
                <FormControl fullWidth>
                  <Select
                    label="Tháng"
                    title="Tháng"
                    variant="outlined"
                    size="small"
                    name="thang"
                    className="SelectThang"
                    defaultValue={dayjs().month()}
                    onChange={(e) => setSelectDay((pre) => ({ ...pre, month: e.target.value }))}
                    MenuProps={{
                      PaperProps: {
                        sx: {
                          maxHeight: 250,
                        },
                      },
                    }}
                  >
                    {fGetAllMonth.map((value, i) => (
                      <MenuItem key={i} value={value}>
                        {value + 1}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <FormControl fullWidth>
                  <Select
                    variant="outlined"
                    size="small"
                    label="Năm"
                    name="nam"
                    defaultValue={dayjs().year()}
                    onChange={(e) => setSelectDay((pre) => ({ ...pre, year: e.target.value }))}
                    MenuProps={{
                      PaperProps: {
                        sx: {
                          maxHeight: 250,
                        },
                      },
                    }}
                  >
                    {fGetAllYear({ startYear: 2020, endYear: dayjs().year() + 1 }).map(
                      (value, i) => (
                        <MenuItem key={i} value={value}>
                          {value}
                        </MenuItem>
                      )
                    )}
                  </Select>
                </FormControl>
              </Box>
            </Grid>

            {togoForm && (
              <>
                <Grid size={4}>
                  <Typography variant="body1" fontWeight="500">
                    Cư dân:
                  </Typography>
                </Grid>
                <Grid size={8}>
                  <Box display="flex" gap={1}>
                    <TextField
                      fullWidth
                      placeholder="Tên cư dân..."
                      variant="outlined"
                      required
                      size="small"
                      disabled
                      value={currentCuDan[0]?.ho_va_ten || ''}
                    />
                    <Button
                      sx={{ marginRight: '5px' }}
                      onClick={openFindDialog}
                      color="primary"
                      variant={currentCuDan.length == 0 ? 'contained' : 'outlined'}
                      // disabled={loading}
                      fullWidth
                    >
                      Cư dân
                    </Button>
                  </Box>
                </Grid>
              </>
            )}
          </Grid>
        </DialogContent>

        <DialogActions sx={{ p: 3, borderTop: '1px solid #eee' }}>
          <Button onClick={Close} variant="outlined" color="error" sx={{ px: 4 }}>
            Hủy
          </Button>
          <Button variant="contained" color="primary" sx={{ px: 4 }} type="submit">
            Tạo
          </Button>
        </DialogActions>

        <DialogFindTableCuDan
          open={dialogFindCuDan.state}
          openForm={closeFindDialog}
          setValue={useCallback(
            (item: responseCuDan, type: 'add' | 'reduce') =>
              type == 'add'
                ? setCurrentCuDan((prev) => [...prev, item])
                : setCurrentCuDan((prev) => prev.filter((value) => value.id != item.id)),
            []
          )}
          item={currentCuDan}
        />
      </form>
    </Dialog>
  );
}
