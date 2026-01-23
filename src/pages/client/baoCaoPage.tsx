import React, { useEffect, useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Chip,
  Button,
  Box,
  IconButton,
  Stack,
  styled,
  AvatarGroup,
} from '@mui/material';
import {
  VisibilityOutlined,
  FileDownloadOutlined,
  InfoOutlined,
  CalendarMonthOutlined,
} from '@mui/icons-material';
import { useSelector } from 'react-redux';
import { type RootState } from '../../hook/redux/store';
import { baoCaoApi } from '../../apis/baoCao.api';
import { type responseBaoCao } from '../../models/baocao.model';
import ImagePopup from '../../components/customs/imagePopup/imagePopup';
import dayjs from 'dayjs';

type ReportType = 'Hằng ngày' | 'Hằng tuần' | 'Hằng tháng';


const StyledTableCell = styled(TableCell)({
  fontWeight: 600,
  color: '#8e8e8e',
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  borderBottom: '1px solid #f0f0f0',
});

const HealthReportTable = () => {
  const stateLogin = useSelector((state: RootState) => state.Oauth);
  const [baoCao, setBaoCao] = useState<responseBaoCao[]>([]);

  useEffect(() => {
    if (stateLogin.user.id) {
      if (stateLogin.user.ma_cu_dan.length > 0) {
        baoCaoApi.getByResidentId({ residentId: stateLogin.user.ma_cu_dan[0].id }).then((res) => {
          if (res.success) {
            setBaoCao(res.data);
          }
        });
      }
    }
  }, []);

  const renderTypeChip = (type: ReportType) => {
    const config: Record<ReportType, { color: string; bg: string }> = {
      'Hằng ngày': { color: '#1976d2', bg: '#eef6ff' },
      'Hằng tuần': { color: '#2e7d32', bg: '#effaf0' },
      'Hằng tháng': { color: '#d32f2f', bg: '#fff1f0' },
    };

    const { color, bg } = config[type];

    return (
      <Chip
        label={type}
        size="small"
        sx={{
          bgcolor: bg,
          color,
          fontWeight: 700,
          borderRadius: '6px',
          fontSize: '0.7rem',
        }}
      />
    );
  };

  return (
    <>
    <title>Báo cáo - Viện Dưỡng Lão</title>
  
    <Box sx={{ p: { xs: 2, md: 4 }, bgcolor: '#fdfdfd', minHeight: '100vh' }}>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', md: 'center' }}
        spacing={2}
        sx={{ mb: 4 }}
      >
        <Box width="100%">
          <Typography variant="h5" sx={{ color: '#1a3353' }} fontFamily="DM Sans Variable, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif, Apple Color Emoji,Segoe UI Emoji, Segoe UI Symbol">
            Báo cáo hình ảnh sức khỏe
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Danh sách kết quả cận lâm sàng và chứng từ y tế.
          </Typography>
        </Box>

        <Stack
          direction="row"
          spacing={1}
          sx={{ overflowX: 'auto', pb: 1, width: '100%', justifyContent: { md: 'flex-end' } }}
        >
          <Button
            variant="contained"
            disableElevation
            sx={{ bgcolor: '#00897b', borderRadius: '8px', textTransform: 'none', px: 3 }}
          >
            Tất cả
          </Button>
        </Stack>
      </Stack>

      <TableContainer
        component={Paper}
        elevation={0}
        sx={{ border: '1px solid #eee', borderRadius: '12px',  }}
      >
        <Table sx={{ minWidth: 800 }}>
          <TableHead sx={{ bgcolor: '#fcfcfc' }}>
            <TableRow>
              <StyledTableCell>Mã báo cáo</StyledTableCell>
              <StyledTableCell>Ngày chụp</StyledTableCell>
              <StyledTableCell>Loại báo cáo</StyledTableCell>
              <StyledTableCell>Tình trạng / Chẩn đoán</StyledTableCell>
              <StyledTableCell>Hình ảnh</StyledTableCell>
              <StyledTableCell>Ngày tạo</StyledTableCell>
              <StyledTableCell align="center">Thao tác</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {baoCao.map((report) => (
              <TableRow
                key={report.id}
                hover
                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}

              >
                <TableCell>
                  <Typography variant="body2" fontWeight={700} color="#1a3353">
                    {report.ma_cu_dan[0].value}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Cư dân: {report.ma_cu_dan[0].value.split('_')[2]}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <CalendarMonthOutlined sx={{ fontSize: 16, color: '#bdbdbd' }} />
                    <Typography variant="body2" color="#555">
                      {dayjs(report.ngay_chup_bao_cao).format('DD/MM/YYYY')}
                    </Typography>
                  </Stack>
                </TableCell>
                <TableCell>{renderTypeChip(report.loai_bao_cao)}</TableCell>
                <TableCell sx={{ fontStyle: 'italic', color: '#444', maxWidth: 300 }}>
                  {report.tinh_trang_suc_khoe}
                </TableCell>
                <TableCell sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'Left',
                    }}>
  
                    <AvatarGroup max={3}>
                      {report.anh_bao_cao?.map((imageUrl, index) => (
                        <ImagePopup
                          key={index}
                          imageUrl={imageUrl}
                          altText={`Hình ảnh báo cáo ${report.id}`}
                        />
                      ))}
                    </AvatarGroup>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" color="#555">
                    {dayjs(report.ngay_chup_bao_cao).format('DD/MM/YYYY')}
                  </Typography>
                </TableCell>
                <TableCell align="center">
                  <Stack direction="row" spacing={0.5} justifyContent="center">
                    <IconButton size="small">
                      <VisibilityOutlined fontSize="small" />
                    </IconButton>
                    <IconButton size="small">
                      <FileDownloadOutlined fontSize="small" />
                    </IconButton>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box
        sx={{
          mt: 3,
          p: 2,
          bgcolor: '#fffbe6',
          borderRadius: '12px',
          display: 'flex',
          border: '1px solid #ffe58f',
        }}
      >
        <InfoOutlined sx={{ color: '#faad14', mr: 2 }} />
        <Box>
          <Typography variant="subtitle2" fontWeight={700} color="#856404" gutterBottom>
            Lưu ý về hình ảnh y tế
          </Typography>
          <Typography variant="caption" display="block" color="#856404" sx={{ lineHeight: 1.5 }}>
            Các hình ảnh trên đây mang tính chất tham khảo cho người thân. Để có kết luận chuyên môn
            chính xác nhất, vui lòng thảo luận trực tiếp với bác sĩ phụ trách tại viện dưỡng lão.
          </Typography>
        </Box>
      </Box>
    </Box>
      </>
  );
};

export default HealthReportTable;
