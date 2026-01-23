import { ImageList, ImageListItem } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { type responseBaoCao } from '../../models/baocao.model';
import { baoCaoApi } from '../../apis/baoCao.api';
import { CONFIG } from '../../config-global';
import { BaoCaoView } from '../../sections/baoCao/view';

export default function ThongTin() {
  const [baoCao, setBaoCao] = useState<responseBaoCao[]>([]);
  const [loadTable, setloadTable] = useState(false);
  const fetchData = () => {
    setloadTable(true);
    baoCaoApi
      .getAll()
      .then((res) => {
        if (res.success) {
          setBaoCao(res.data);
        }
      })
      .finally(() => setloadTable(false));
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <title>{`Báo cáo - ${CONFIG.appName}`}</title>
      <BaoCaoView data={baoCao} reload={fetchData} total={20} loadTable={loadTable} />
    </>
  );
}
