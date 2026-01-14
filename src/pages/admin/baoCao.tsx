import { ImageList, ImageListItem } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { type responseBaoCao } from '../../models/baocao.model';
import { baoCaoApi } from '../../apis/baoCao.api';
import { CONFIG } from '../../config-global';
import { BaoCaoView } from '../../sections/baoCao/view';

export default function ThongTin() {
  const [baoCao, setBaoCao] = useState<responseBaoCao[]>([]);

  const fetchData = () =>
    baoCaoApi.getAll().then((res) => {
      if (res.success) {
        setBaoCao(res.data);
      }
    });

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <title>{`Báo cáo - ${CONFIG.appName}`}</title>
      <BaoCaoView data={baoCao} reload={fetchData} total={20} />
    </>
  );
}
