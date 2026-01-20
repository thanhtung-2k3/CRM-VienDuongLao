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
import { KyThanhToanItem_Menu, KyThanhToanPopover } from '../../components/menu/KyThanhToan.menu';
import useDebounce from '../../hook/custom/useDebounce';
import { fGetAllMonth, fGetAllYear } from '../../utils/format-time';

interface StatCardProps {
  icon: React.ElementType;
  title: string;
  value: string;
  subTitle: string;
  color: string;
  sx?: SxProps<Theme>;
}

export default function HoaDonPage() {
  const [kyDongPhi, setKyDongPhi] = useState<responseKyDongPhi[]>([]);
  const [ThongKe, setThongKe] = useState<responseKyDongPhiThongKe>(kyDongPhiModel.statistics);
  const [filterData, setFilterData] = useState({
    name: '',
    month: dayjs().month(),
    year: dayjs().year(),
  });
  const filterDataDebounce = useDebounce(filterData.name, 1000);
  const fecthData = (name: string = '', month: number | string = '', year: number | string = '') =>
    KyDongPhiApi.getFilter(name, month, year).then((res) => {
      setKyDongPhi(res.success ? res.data : []);
    });
  useEffect(() => {
    if (kyDongPhi.length === 0) {
      fecthData(String(filterDataDebounce), filterData.month + 1, filterData.year);
    }
    KyDongPhiApi.getStatistics().then((res) => {
      if (res.success) {
        setThongKe(res.data);
      }
    });
  }, []);

  useEffect(() => {
    if (filterData || filterDataDebounce) {
      fecthData(String(filterDataDebounce), filterData.month + 1, filterData.year);
    }
  }, [filterData, filterDataDebounce]);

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
              onChange={(e) => setFilterData((pre) => ({ ...pre, name: e.target.value }))}
            />
            <Select
              size="small"
              value={filterData.month}
              sx={{ borderRadius: 3, minWidth: 120 }}
              onChange={(e) => setFilterData((pre) => ({ ...pre, month: e.target.value }))}
            >
              {fGetAllMonth.map((value, i) => (
                <MenuItem key={value + i} value={value}>
                  Tháng {value + 1}
                </MenuItem>
              ))}
            </Select>
            <Select
              size="small"
              value={filterData.year}
              sx={{ borderRadius: 3, minWidth: 100 }}
              onChange={(e) => setFilterData((pre) => ({ ...pre, year: e.target.value }))}
            >
              {fGetAllYear({}).map((value, i) => (
                <MenuItem key={value + i} value={value}>
                  {value}
                </MenuItem>
              ))}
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

const KyDongPhi = ({ kyDongPhi }: { kyDongPhi: responseKyDongPhi }) => {
  const [showDetail, setShowDetail] = useState<boolean>(false);
  const toggleShowDetail = useCallback(() => setShowDetail((pre) => !pre), [setShowDetail]);

  return (
    <>
      <TableRow
        sx={{
          borderBottom: '1px solid #f0f0f0',
          cursor: 'pointer',
          '&:hover': {
            bgcolor: '#eaeaeaea',
          },
        }}
      >
        <TableCell onClick={toggleShowDetail}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                {kyDongPhi.ten_cu_dan || ''}
              </Typography>
            </Box>
          </Box>
        </TableCell>
        <TableCell onClick={toggleShowDetail}>
          {kyDongPhi.thang} - {kyDongPhi.nam}
        </TableCell>
        <TableCell onClick={toggleShowDetail} sx={{ fontWeight: 700 }}>
          {fNumber(kyDongPhi.so_tien_can_dong)} Vnd
        </TableCell>
        <TableCell onClick={toggleShowDetail} sx={{ color: 'text.secondary' }}>
          {dayjs(kyDongPhi.tao_ngay).format('DD/MM/YYYY')}
        </TableCell>
        <TableCell onClick={toggleShowDetail}>
          <Label color={kyDongPhi.trang_thai === 'Đã thanh toán' ? 'success' : 'error'}>
            {kyDongPhi.trang_thai}
          </Label>
        </TableCell>

        <TableCell
          align="right"
          sx={{ display: 'flex', alignItems: 'center', justifyContent: 'right' }}
        >
          <KyThanhToanItem_Menu />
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
    if (
      show &&
      item.ma_lich_su_thanh_toan.length > 0 &&
      lichSuThanhToan.id != item.ma_lich_su_thanh_toan[0].id
    ) {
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
            {item.ma_lich_su_thanh_toan.length ? (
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
                </TableBody>
              </Table>
            ) : (
              <Box
                display="flex"
                alignItems="center"
                justifyContent="center"
                sx={{ fontSize: '15px', padding: 3, fontWeight: 600 }}
              >
                Chưa có lịch sử thanh toán
              </Box>
            )}
          </Box>
        </Collapse>
      </TableCell>
    </TableRow>
  );
};
