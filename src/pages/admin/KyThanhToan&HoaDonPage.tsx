import { AccessTime, CalendarToday, PieChart, Search, TrendingUp } from '@mui/icons-material';
import {
  Avatar,
  Box,
  Button,
  Collapse,
  Grid,
  InputAdornment,
  MenuItem,
  Paper,
  Select,
  type SxProps,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  type Theme,
  Typography,
} from '@mui/material';
import {
  kyDongPhiModel,
  type responseKyDongPhiThongKe,
  type responseKyDongPhi,
} from '../../models/kyDongPhi.model';
import { useEffect, useState, useCallback } from 'react';
import { KyDongPhiApi } from '../../apis/kyDongPhiApi.api';
import dayjs from 'dayjs';
import { fNumber } from '../../utils/format-number';
import { LichSuThanhToanApi } from '../../apis/lichSuThanhToan.api';
import {
  lichSuTHnahToanModel,
  type responseLichSuThanhToan,
} from '../../models/lichSuThanhToan.model';
import { colorPhuongThuc } from '../../configs/color';
import { Label, type LabelColor } from '../../components/label';
import { icon } from '../../layouts/nav-config-dashboard';
import { KyThanhToanPopover } from '../../components/menu/KyThanhToan.menu';

interface StatCardProps {
  icon: React.ElementType;
  title: string;
  value: string;
  subTitle: string;
  color: string;
  sx?: SxProps<Theme>;
}

const StatCard = ({ icon: Icon, title, value, subTitle, color, sx }: StatCardProps) => (
  <Paper
    elevation={0}
    sx={{
      p: 2,
      borderRadius: 3,
      border: '1px solid #f0f0f0',
      height: '100%',
      minHeight: 120,
      ...sx,
    }}
  >
    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1, alignItems: 'center' }}>
      <Avatar sx={{ bgcolor: `${color}15`, color }}>
        <Icon fontSize="small" />
      </Avatar>
      <Typography
        variant="caption"
        sx={{ color, fontWeight: 'bold', bgcolor: `${color}10`, px: 1, borderRadius: 1 }}
      >
        {subTitle}
      </Typography>
    </Box>
    <Typography variant="body2" sx={{ color }} gutterBottom>
      {title}
    </Typography>
    <Typography variant="h5" sx={{ fontWeight: 700, color }}>
      {value}
    </Typography>
  </Paper>
);

export default function HoaDonPage() {
  const [kyDongPhi, setKyDongPhi] = useState<responseKyDongPhi[]>([]);
  const [ThongKe, setThongKe] = useState<responseKyDongPhiThongKe>(kyDongPhiModel.statistics);
  const fecthData = () =>
    KyDongPhiApi.getAll('', 'all', 'all').then((res) => {
      setKyDongPhi(res.success ? res.data : []);
    });
  useEffect(() => {
    if (kyDongPhi.length === 0) {
      fecthData();
    }
    KyDongPhiApi.getStatistics().then((res) => {
      if (res.success) {
        setThongKe(res.data);
      }
    });
  }, []);
  return (
    <Box sx={{ bgcolor: '#f8f9fa', minHeight: '100vh', px: 6 }}>
      <Paper sx={{ p: 3, borderRadius: 4, border: '1px solid #f0f0f0' }} elevation={0}>
        <Box
          mb={1}
          sx={{ display: 'flex', gap: 1, alignItems: 'center', justifyContent: 'space-between' }}
        >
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
          </Box>
          <Box display="flex" gap={1}>
            <TextField
              size="small"
              placeholder="Tìm cư dân..."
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

            <KyThanhToanPopover />
          </Box>
        </Box>
        <Grid container justifyContent="space-between" sx={{ mb: 3, xs: 12, md: 4 }}>
          <Grid width="24%">
            <StatCard
              sx={{ boxShadow: '5px 5px 5px #00000025', bgcolor: '#2e7d3225' }}
              icon={TrendingUp}
              title="Tổng doanh thu tích lũy"
              value={fNumber(ThongKe?.total_accumulated_revenue || 0) + 'đ'}
              subTitle="LIFETIME TOTAL"
              color="#2e7d32"
            />
          </Grid>

          <Grid width="24%">
            <StatCard
              sx={{ boxShadow: '5px 5px 5px #00000025', bgcolor: '#1976d225' }}
              icon={CalendarToday}
              title="Doanh thu trong tháng"
              value={fNumber(ThongKe?.monthly_revenue.toString() || 0) + 'đ'}
              subTitle="THÁNG 12/2025"
              color="#1976d2"
            />
          </Grid>

          <Grid width="24%">
            <StatCard
              sx={{ boxShadow: '5px 5px 5px #00000025', bgcolor: '#ed6c0225' }}
              icon={AccessTime}
              title="Số cụ chưa đóng phí (T12)"
              value={ThongKe?.unpaid_residents_count.toString() || '0'}
              subTitle="T12"
              color="#ed6c02"
            />
          </Grid>

          <Grid width="24%">
            <StatCard
              sx={{ boxShadow: '5px 5px 5px #00000025', bgcolor: '#00897b25' }}
              icon={PieChart}
              title="Trung bình phí / Cụ"
              value={fNumber(ThongKe?.average_fee_per_resident.toString()) + 'đ'}
              subTitle=""
              color="#00897b"
            />
          </Grid>
        </Grid>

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
                <TableCell>TÊN CƯ DÂN</TableCell>
                <TableCell>KỲ THANH TOÁN</TableCell>
                <TableCell>SỐ TIỀN</TableCell>
                <TableCell>NGÀY TẠO</TableCell>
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
  const toggleShowDetail = useCallback(() => setShowDetail((pre) => !pre), [setShowDetail]);

  return (
    <>
      <TableRow
        onClick={toggleShowDetail}
        sx={{
          borderBottom: '1px solid #f0f0f0',
          '&:hover': {
            bgcolor: '#9e9e9e',
          },
        }}
      >
        <TableCell>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                {kyDongPhi.ten_cu_dan || ''}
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
          {/* <Button
            variant="outlined"
            size="small"
            sx={{ minWidth: 0, p: 0.5, borderColor: '#eee' }}
            onClick={toggleShowDetail}
          >
            Thanh toán
          </Button> */}
          <Button
            variant="outlined"
            size="small"
            sx={{ minWidth: 0, p: 0.5, borderColor: '#eee' }}
            onClick={toggleShowDetail}
          >
            {icon('ic_show', '#637381', 22)}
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
  const [lichSuThanhToan, setLichSuThanhToan] = useState<responseLichSuThanhToan>(
    lichSuTHnahToanModel.init
  );
  useEffect(() => {
    if (show && item.ma_lich_su_thanh_toan.length > 0) {
      LichSuThanhToanApi.getId(item.ma_lich_su_thanh_toan[0].id).then((res) => {
        setLichSuThanhToan(res.success ? res.data : lichSuTHnahToanModel.init);
      });
    }
  }, [show, item.id]);
  return (
    <TableRow>
      <TableCell sx={{ p: 0, borderBottom: show ? '1px solid #f0f0f0' : 'none' }} colSpan={7}>
        <Collapse in={show} timeout="auto" unmountOnExit>
          <Box sx={{ p: 0, bgcolor: '#f5f5f5', borderRadius: 0, fontWeight: 600 }}>
            <Table>
              <TableHead>
                <TableRow
                  sx={{
                    backgroundColor: '#e0e0e0',
                    '& th': { fontWeight: 700, color: '#333' },
                  }}
                >
                  <TableCell sx={{ fontWeight: 700 }}>Mã giao dịch</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Phương thức</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Ngày thanh toán</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Số tiền</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Ghi chú</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {item.ma_lich_su_thanh_toan.length ? (
                  <TableRow>
                    <TableCell>{lichSuThanhToan.ma_lich_su_thanh_toan}</TableCell>
                    <TableCell>
                      <Label color={colorPhuongThuc[lichSuThanhToan.phuong_thuc] as LabelColor}>
                        {lichSuThanhToan.phuong_thuc}
                      </Label>
                    </TableCell>

                    <TableCell sx={{ fontWeight: 700 }}>
                      {dayjs(lichSuThanhToan.ngay_dong_phi).format('DD/MM/YYYY')}
                    </TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>
                      {fNumber(lichSuThanhToan.so_tien_dong)} Vnd
                    </TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>{lichSuThanhToan.ghi_chu}</TableCell>
                  </TableRow>
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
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
