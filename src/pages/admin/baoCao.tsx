import { ImageList, ImageListItem } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { type responseBaoCao } from '../../models/baocao.model';
import { baoCaoApi } from '../../apis/baoCao.api';
import { CONFIG } from '../../config-global';
import { BaoCaoView } from '../../sections/baoCao/view';

export default function ThongTin() {
  const [baoCao, setBaoCao] = useState<responseBaoCao[]>([]);
  useEffect(() => {
    baoCaoApi.getAll().then((res) => {
      if (res.success) {
        console.log(res.data)
        setBaoCao(res.data);
      }
    });
  }, []);

  return (
  <>
       <title>{`Báo cáo - ${CONFIG.appName}`}</title>
       <BaoCaoView data={baoCao} reload={()=>{}} total={20}/>
     </>
  );
}
