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
import { TableLoading } from '../../sections/table-no-data';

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
  const [loadingTable, setLoadingTable] = useState(false);
  const [filterData, setFilterData] = useState({
    name: '',
    month: dayjs().month(),
    year: dayjs().year(),
  });
  const filterDataDebounce = useDebounce(filterData.name, 800);
  const fecthData = (
    name: string = '',
    month: number | string = '',
    year: number | string = ''
  ) => {
    setLoadingTable(true);
    KyDongPhiApi.getFilter(name, month, year)
      .then((res) => {
        setKyDongPhi(res.success ? res.data : []);
      })
      .finally(() => setLoadingTable(false));
  };

  const fecthStatistics = (month: number | string = '', year: number | string = '') =>
    KyDongPhiApi.getStatistics(month, year).then((res) => {
      if (res.success) {
        setThongKe(res.data);
      }
    });

  useEffect(() => {
    Promise.all([
      fecthStatistics(filterData.month + 1, filterData.year),
      fecthData(String(filterDataDebounce), filterData.month + 1, filterData.year),
    ]);
  }, []);

  useEffect(() => {
    fecthStatistics(filterData.month + 1, filterData.year);
    fecthData(String(filterDataDebounce), filterData.month + 1, filterData.year);
  }, [filterData.month, filterData.year, filterDataDebounce]);

  return (
    <Box sx={{ bgcolor: '#f8f9fa', minHeight: '100vh', px: 6 }}>
      <Paper sx={{ p: 3, borderRadius: 4, border: '1px solid #f0f0f0' }} elevation={0}>
        <Box
          mb={1}
          sx={{ display: 'flex', gap: 1, alignItems: 'center', justifyContent: 'space-between' }}
        >
          <Grid width="100%" container justifyContent="space-between" size={12}>
            <Grid sx={{ mb: 2, xs: 12, md: 6 }} justifyContent="center">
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
            </Grid>
            <Grid sx={{ mb: 2, xs: 12, md: 6 }} justifyContent="center">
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
                  id="thangSelect"
                  onChange={(e) => setFilterData((pre) => ({ ...pre, month: e.target.value }))}
                  MenuProps={{
                    PaperProps: {
                      sx: {
                        maxHeight: 250,
                      },
                    },
                  }}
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

                <KyThanhToanPopover
                  reload={() =>
                    fecthData(String(filterDataDebounce), filterData.month + 1, filterData.year)
                  }
                />
              </Box>
            </Grid>
          </Grid>
        </Box>
        <Box sx={{ flexGrow: 1, mb: 4, width: '100%' }}>
          <Grid container spacing={3} justifyContent="center">
            <Grid sx={{ xs: 12, sm: 12, md: 12 }}>
              <StatCard
                sx={{
                  boxShadow: '0px 4px 10px rgba(0,0,0,0.05)',
                  bgcolor: '#2e7d3208',
                  height: '100%',
                }}
                icon={TrendingUp}
                title="Tổng doanh thu tích lũy"
                value={fNumber(ThongKe?.total_accumulated_revenue || 0) + 'đ'}
                subTitle="LIFETIME TOTAL"
                color="#2e7d32"
              />
            </Grid>

            <Grid sx={{ xs: 12, sm: 6, md: 3 }}>
              <StatCard
                sx={{
                  boxShadow: '0px 4px 10px rgba(0,0,0,0.05)',
                  bgcolor: '#1976d208',
                  height: '100%',
                }}
                icon={CalendarToday}
                title={`Doanh thu trong tháng (${filterData.month + 1})`}
                value={fNumber(ThongKe?.monthly_revenue || 0) + 'đ'}
                subTitle={`THÁNG ${filterData.month + 1}/${filterData.year}`}
                color="#1976d2"
              />
            </Grid>

            <Grid sx={{ xs: 12, sm: 6, md: 3 }}>
              <StatCard
                sx={{
                  boxShadow: '0px 4px 10px rgba(0,0,0,0.05)',
                  bgcolor: '#ed6c0208',
                  height: '100%',
                }}
                icon={AccessTime}
                title="Số cụ chưa đóng phí"
                value={ThongKe?.unpaid_residents_count?.toString() || '0'}
                subTitle={`T${filterData.month + 1}`}
                color="#ed6c02"
              />
            </Grid>

            <Grid sx={{ xs: 12, sm: 6, md: 3 }}>
              <StatCard
                sx={{
                  boxShadow: '0px 4px 10px rgba(0,0,0,0.05)',
                  bgcolor: '#00897b08',
                  height: '100%',
                }}
                icon={PieChart}
                title="Trung bình phí / Cụ"
                value={fNumber(ThongKe?.average_fee_per_resident || 0) + 'đ'}
                subTitle=""
                color="#00897b"
              />
            </Grid>
          </Grid>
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
                <TableCell width={250}>TÊN CƯ DÂN</TableCell>
                <TableCell>KỲ THANH TOÁN</TableCell>
                <TableCell>SỐ TIỀN</TableCell>
                <TableCell>TRẠNG THÁI</TableCell>
                <TableCell>NGÀY TẠO</TableCell>
                <TableCell align="right">TÙY CHỌN</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loadingTable && <TableLoading loading={loadingTable}/>}
              {!loadingTable && kyDongPhi.map((kyDongPhiItem) => (
                <KyDongPhi
                  key={kyDongPhiItem.id}
                  kyDongPhi={kyDongPhiItem}
                  reload={() =>
                    fecthData(String(filterDataDebounce), filterData.month + 1, filterData.year)
                  }
                />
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
              {fNumber(kyDongPhi.reduce((acc, curr) => acc + curr.so_tien_can_dong, 0))}đ
            </Typography>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}

const StatCard = ({ icon: Icon, title, value, subTitle, color, sx }: StatCardProps) => (
  <Box
    sx={{
      p: 2,
      borderRadius: 4,
      border: '1px solid #f0f0f0',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      minHeight: 140,
      minWidth: 250,
      boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
      ...sx,
    }}
  >
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
      <Avatar sx={{ bgcolor: `${color}15`, color, width: 40, height: 40 }}>
        <Icon fontSize="small" />
      </Avatar>
      <Typography
        variant="caption"
        sx={{
          color,
          fontWeight: 700,
          bgcolor: `${color}10`,
          borderRadius: 1,
        }}
      >
        {subTitle}
      </Typography>
    </Box>
    <Box>
      <Typography variant="body2" sx={{ color, opacity: 0.8, mb: 0.5, fontWeight: 500 }}>
        {title}
      </Typography>
      <Typography variant="h5" sx={{ fontWeight: 800, color }}>
        {value}
      </Typography>
    </Box>
  </Box>
);

const KyDongPhi = ({
  kyDongPhi,
  reload = () => {},
}: {
  kyDongPhi: responseKyDongPhi;
  reload?: () => void;
}) => {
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
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              overflow: 'inherit',
            }}
          >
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
        <TableCell onClick={toggleShowDetail} width={150}>
          <Label color={kyDongPhi.trang_thai === 'Đã thanh toán' ? 'success' : 'error'}>
            {kyDongPhi.trang_thai}
          </Label>
        </TableCell>
        <TableCell onClick={toggleShowDetail} sx={{ color: 'text.secondary' }}>
          {dayjs(kyDongPhi.tao_ngay).format('DD/MM/YYYY')}
        </TableCell>

        <TableCell
          align="right"
          sx={{ display: 'flex', alignItems: 'center', justifyContent: 'right' }}
        >
          <KyThanhToanItem_Menu kyDongPhi={kyDongPhi} reload={reload} />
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
