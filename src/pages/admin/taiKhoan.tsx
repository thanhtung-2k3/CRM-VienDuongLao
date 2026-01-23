import { useEffect, useState } from 'react';
import { CONFIG } from '../../config-global';
import { taiKhoanApi } from '../../apis/taiKhoan.api';
import type { responseTaiKhoan } from '../../models/taiKhoan.model';
import { TaiKhoanView } from '../../sections/taiKhoan/view';

export default function Page() {
  const [taiKhoans, setTaiKhoans] = useState<responseTaiKhoan[]>([]);
  const [total, setTotal] = useState(0);
  const [loadTable, setloadTable] = useState(false);

  const fetchData = () => {
    setloadTable(true);
    taiKhoanApi
      .search()
      .then((res) => {
        if (res.success) {
          setTaiKhoans(res.data);
          setTotal(res.total);
        }
      })
      .finally(() => setloadTable(false));
  };

  useEffect(() => {
    fetchData();
  }, []);
  return (
    <>
      <title>{`Cư dân - ${CONFIG.appName}`}</title>
      <TaiKhoanView data={taiKhoans} reload={fetchData} total={total} loadTable={loadTable}/>
    </>
  );
}
