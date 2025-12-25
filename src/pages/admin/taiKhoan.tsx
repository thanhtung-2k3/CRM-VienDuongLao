import { useEffect, useState } from 'react';
import { CONFIG } from '../../config-global';
import { CuDanView } from '../../sections/cuDan/view';
import { taiKhoanApi } from '../../apis/taiKhoan.api';
import type { responseTaiKhoan } from '../../models/taiKhoan.model';
import { TaiKhoanView } from '../../sections/taiKhoan/view';

// ----------------------------------------------------------------------

export default function Page() {
  const [taiKhoans, setTaiKhoans] = useState<responseTaiKhoan[]>([]);
  const [total, setTotal] = useState(0)
  const fetchData = () => {
    taiKhoanApi.search().then((res) => {
      if (res.success) {
        setTaiKhoans(res.data);
        setTotal(res.total)
      }
    });
  };

  useEffect(() => {
    fetchData()
  }, []);
  return (
    <>
      <title>{`Cư dân - ${CONFIG.appName}`}</title>
      <TaiKhoanView data={taiKhoans} reload={fetchData} total={total}/>
    </>
  );
}
