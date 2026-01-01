import {
  AccessTime,
  CalendarToday,
  GetApp,
  Label,
  PieChart,
  Search,
  TrendingUp,
} from '@mui/icons-material';
import {
  Avatar,
  Box,
  Button,
  ClickAwayListener,
  Collapse,
  Grid,
  InputAdornment,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import { type responseKyDongPhi } from '../../models/kyDongPhi.model';
import { use, useEffect, useState } from 'react';
import { KyDongPhiApi } from '../../apis/kyDongPhiApi.api';
import dayjs from 'dayjs';
import { fNumber } from '../../utils/format-number';
import { thanhToanApi } from '../../apis/thanhToan.api';
import { responseThanhToan, thanhToanModel } from '../../models/thanhToan.model';
import { LichSuThanhToanApi } from '../../apis/lichSuThanhToan.api';
import { lichSuTHnahToanModel, responseLichSuThanhToan } from '../../models/lichSuThanhToan.model';

interface StatCardProps {
  icon: React.ElementType;
  title: string;
  value: string;
  subTitle: string;
  color: string;
}

const StatCard = ({ icon: Icon, title, value, subTitle, color }: StatCardProps) => (
  <Paper
    elevation={0}
    sx={{ p: 2, borderRadius: 3, border: '1px solid #f0f0f0', height: '100%', minHeight: 120 }}
  >
    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1, alignItems: 'center' }}>
      <Avatar sx={{ bgcolor: `${color}15`, color: color }}>
        <Icon fontSize="small" />
      </Avatar>
      <Typography
        variant="caption"
        sx={{ color: color, fontWeight: 'bold', bgcolor: `${color}10`, px: 1, borderRadius: 1 }}
      >
        {subTitle}
      </Typography>
    </Box>
    <Typography variant="body2" color="text.secondary" gutterBottom>
      {title}
    </Typography>
    <Typography variant="h5" sx={{ fontWeight: 700 }}>
      {value}
    </Typography>
  </Paper>
);

export default function HoaDonPage() {
  const [kyDongPhi, setKyDongPhi] = useState<responseKyDongPhi[]>([]);
  useEffect(() => {
    if (kyDongPhi.length === 0) {
      KyDongPhiApi.getAll(10, 1, '').then((res) => {
        setKyDongPhi(res.data || []);
      });
    }
  }, [kyDongPhi]);
  return (
    <Box sx={{ p: 4, bgcolor: '#f8f9fa', minHeight: '100vh' }}>
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid sx={{ mb: { xs: 12, md: 3, sm: 3 } }}>
          <StatCard
            icon={TrendingUp}
            title="Tổng doanh thu tích lũy"
            value="176.000.000 đ"
            subTitle="LIFETIME TOTAL"
            color="#2e7d32"
          />
        </Grid>
        <Grid sx={{ mb: { xs: 12, md: 3, sm: 3 } }}>
          <StatCard
            icon={CalendarToday}
            title="Doanh thu trong tháng"
            value="15.000.000 đ"
            subTitle="THÁNG 12/2025"
            color="#1976d2"
          />
        </Grid>
        <Grid sx={{ mb: { xs: 12, md: 3, sm: 6 } }}>
          <StatCard
            icon={AccessTime}
            title="Số cụ chưa đóng phí (T12)"
            value="5 cụ"
            subTitle="T12"
            color="#ed6c02"
          />
        </Grid>
        <Grid sx={{ mb: { xs: 12, md: 3, sm: 6 } }}>
          <StatCard
            icon={PieChart}
            title="Trung bình phí / Cụ"
            value="14.666.667 đ"
            subTitle=""
            color="#00897b"
          />
        </Grid>
      </Grid>

      <Paper sx={{ p: 3, borderRadius: 4, border: '1px solid #f0f0f0' }} elevation={0}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 3,
            flexWrap: 'wrap',
            gap: 2,
          }}
        >
          <Box>
            <Typography
              variant="h6"
              sx={{ display: 'flex', alignItems: 'center', fontWeight: 700 }}
            >
              <Box
                sx={{
                  bgcolor: '#2e7d32',
                  color: 'white',
                  borderRadius: 1,
                  p: 2,
                  mr: 1,
                  display: 'flex',
                  width: 24,
                  height: 24,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                $
              </Box>
              Lịch sử Hóa đơn & Thanh toán
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Danh sách tổng hợp tất cả giao dịch trong hệ thống
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <TextField
              size="small"
              placeholder="Tìm tên cư dân..."
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search fontSize="small" />
                  </InputAdornment>
                ),
              }}
              sx={{ width: 250, '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
            />
            <Select size="small" value="12" sx={{ borderRadius: 3, minWidth: 120 }}>
              <MenuItem value="12">Tháng 12</MenuItem>
            </Select>
            <Select size="small" value="2025" sx={{ borderRadius: 3, minWidth: 100 }}>
              <MenuItem value="2025">2025</MenuItem>
            </Select>
            <Button
              variant="contained"
              startIcon={<GetApp />}
              sx={{ bgcolor: '#004d40', borderRadius: 2, textTransform: 'none' }}
            >
              Xuất Báo Cáo
            </Button>
          </Box>
        </Box>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow
                sx={{
                  '& th': {
                    borderBottom: '1px solid #f0f0f0',
                    color: 'text.secondary',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                  },
                }}
              >
                <TableCell>MÃ HÓA ĐƠN</TableCell>
                <TableCell>CƯ DÂN</TableCell>
                <TableCell>KỲ THANH TOÁN</TableCell>
                <TableCell>SỐ TIỀN</TableCell>
                <TableCell>NGÀY ĐÓNG</TableCell>
                <TableCell>TRẠNG THÁI</TableCell>
                <TableCell align="right">TÙY CHỌN</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {kyDongPhi.map((kyDongPhiItem) => (
                <KyDongPhi key={kyDongPhiItem.id} kyDongPhi={kyDongPhiItem} />
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Footer của Bảng */}
        <Box
          sx={{
            mt: 3,
            pt: 2,
            borderTop: '1px solid #f0f0f0',
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <Typography variant="caption" color="text.secondary">
            Hiển thị 1 hóa đơn trong kỳ lọc
          </Typography>
          <Box sx={{ textAlign: 'right' }}>
            <Typography variant="caption" color="text.secondary">
              TỔNG CỘNG (THEO BỘ LỌC)
            </Typography>
            <Typography variant="h6" sx={{ color: '#004d40', fontWeight: 700 }}>
              15.000.000 đ
            </Typography>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}

const KyDongPhi = ({ kyDongPhi }: { kyDongPhi: responseKyDongPhi }) => {
  const [showDetail, setShowDetail] = useState<boolean>(false);

  return (
    <>
      <TableRow sx={{ '& td': { borderBottom: 'none' } }}>
        <TableCell sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
          {kyDongPhi.ma_ky_dong_phi[0]?.value || ''}
        </TableCell>
        <TableCell>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Avatar sx={{ width: 32, height: 32 }} src="/path-to-avatar.jpg" />
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                {kyDongPhi.ten_cu_dan || ''}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Phòng 101
              </Typography>
            </Box>
          </Box>
        </TableCell>
        <TableCell>
          {kyDongPhi.thang} - {kyDongPhi.nam}
        </TableCell>
        <TableCell sx={{ fontWeight: 700 }}>{fNumber(kyDongPhi.so_tien_can_dong)} Vnd</TableCell>
        <TableCell sx={{ color: 'text.secondary' }}>
          {dayjs(kyDongPhi.tao_ngay).format('DD/MM/YYYY')}
        </TableCell>
        <TableCell>
          <Label color={kyDongPhi.trang_thai === 'Đã thanh toán' ? 'success' : 'error'}>
            {kyDongPhi.trang_thai}
          </Label>
        </TableCell>

        <TableCell align="right">
          <Button
            variant="outlined"
            size="small"
            sx={{ minWidth: 0, p: 0.5, borderColor: '#eee' }}
            onClick={() => setShowDetail((pre) => !pre)}
          >
            📄
          </Button>
        </TableCell>
      </TableRow>
      <ChiTietLichSuThanhToan show={showDetail} item={kyDongPhi} setShowDetail={setShowDetail} />
    </>
  );
};

const ChiTietLichSuThanhToan = ({
  show,
  item,
  setShowDetail,
}: {
  show: boolean;
  item: responseKyDongPhi;
  setShowDetail: (show: boolean) => void;
}) => {
  const [thanhToan, setThanhToan] = useState<responseLichSuThanhToan>(lichSuTHnahToanModel.init);
  useEffect(() => {
    if (show) {
      LichSuThanhToanApi.getId(item.id).then((res) => {
        setThanhToan(res.success ? res.data : lichSuTHnahToanModel.init);
      });
    }
  }, [show, item.id]);
  return (
    <TableRow>
      <TableCell sx={{ p: 0, borderBottom: show ? '1px solid #f0f0f0' : 'none' }} colSpan={7}>
        <Collapse in={show} timeout="auto" unmountOnExit>
          <Box sx={{ p: 4, bgcolor: '#f5f5f5', borderRadius: 2, fontWeight: 600 }}>
            <Table>
              <TableHead>
                <TableRow
                  sx={{
                    backgroundColor: '#e0e0e0',
                    '& th': { fontWeight: 700, color: '#333' },
                  }}
                >
                  <TableCell sx={{ fontWeight: 700 }}>Mã giao dịch</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Tên cư dân</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Ngày thanh toán</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Số tiền</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Kỳ đóng phí</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {thanhToan.id !== 0 ? (
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700 }}>
                      {thanhToan.ma_lich_su_thanh_toan}
                    </TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>{thanhToan.ten_cu_dan}</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>
                      {dayjs(thanhToan.ngay_dong_phi).format('DD/MM/YYYY')}
                    </TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>
                      {fNumber(thanhToan.so_tien_da_dong)} Vnd
                    </TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>
                      {thanhToan.ma_ky_dong_phi[0].value}
                    </TableCell>
                  </TableRow>
                ) : (
                  <TableRow>
                    <TableCell colSpan={3} align="center" sx={{ py: 3 }}>
                      <Box sx={{ fontSize: '15px', fontWeight: 600 }}>
                        Chưa có lịch sử thanh toán
                      </Box>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Box>
        </Collapse>
      </TableCell>
    </TableRow>
  );
};
