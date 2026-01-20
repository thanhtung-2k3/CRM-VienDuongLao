import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  Grid,
  InputLabel,
  Select,
  Switch,
  TextField,
  Typography,
} from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { type FormEvent, useCallback, useState } from 'react';
import { type responseCuDan } from '../../../../models/cudan.model';
import DialogFindTableCuDan from '../dialogFindTableCuDan';
import { KyDongPhiApi } from '../../../../apis/kyDongPhiApi.api';
import { type createAllKyDongPhi, type createKyDongPhi } from '../../../../models/kyDongPhi.model';
import { toastMessage } from '../../toast/toast';
import dayjs, { type Dayjs } from 'dayjs';

type Props = {
  open: boolean;
  handleClose: () => void;
  reload?: () => void;
};

export default function CreateFormKyThanhToan({ open, handleClose, reload = () => {} }: Props) {
  const [togoForm, setTogoForm] = useState(false);
  const [currentCuDan, setCurrentCuDan] = useState<responseCuDan[]>([]);
  const [selectDay, setSelectDay] = useState<Dayjs | string | null>(null);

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

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (selectDay) {
      const result = togoForm
        ? KyDongPhiApi.create({
            thang:
              'T' +
              (dayjs(selectDay).month() + 1 < 10
                ? `0${dayjs(selectDay).month() + 1}`
                : dayjs(selectDay).month() + 1),
            nam: dayjs(selectDay).year(),
            ma_cu_dan: currentCuDan[0].ma_cu_dan,
          } as createKyDongPhi)
        : KyDongPhiApi.createAll({
            thang: dayjs(selectDay).month() + 1,
            nam: dayjs(selectDay).year(),
          } as createAllKyDongPhi);

      result.then((res) => {
        if (res.success) {
          toastMessage({ type: 'success', message: res.message });
        } else {
          toastMessage({ type: 'error', message: res.message });
        }
      });
    }
  };

  const Close = useCallback(() => {
    handleClose();
  }, [handleClose]);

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
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="body2">Tất cả</Typography>
                <Switch value={togoForm} onChange={(e) => setTogoForm(e.target.checked)} />
                <Typography variant="body2">Cá nhân</Typography>
              </Box>
            </Grid>

            <Grid size={4}>
              <Typography variant="body1" fontWeight="500">
                Ngày tạo:
              </Typography>
            </Grid>
            <Grid size={8}>
              {/* <Box>
                <FormControl fullWidth sx={{}}>
  
                  <Select
                    variant="outlined"
                    size="small"
                    labelId="role-select-label"
                    id="gioi_tinh-select"
                    name="Tháng"
                    defaultValue="Nam"
                    // disabled={isProcessingId}
                    label="Giới tính"
                  >
                   {}
                  </Select>
                </FormControl>
              </Box> */}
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
