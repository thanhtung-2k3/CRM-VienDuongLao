import { useEffect, useState } from 'react';
import { CONFIG } from '../../config-global';
import { NguoiThanView } from '../../sections/nguoiThan/view';
import type { responseNguoiThan } from '../../models/nguoithan.model';
import { nguoiThanApi } from '../../apis/nguoiThan.api';

// ----------------------------------------------------------------------

export default function Page() {
  const [nguoiThans, setNguoiThans] = useState<responseNguoiThan[]>([]);
  const [total, setTotal] = useState(0);
  const [loadTable, setloadTable] = useState(false);
  const fetchData = (page = 1, size = 10) => {
    setloadTable(true);
    nguoiThanApi
      .search(size, page)
      .then((res) => {
        if (res.success) {
          setNguoiThans(res.data);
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
      <title>{`Users - ${CONFIG.appName}`}</title>
      <NguoiThanView data={nguoiThans} reload={fetchData} total={total} loadTable={loadTable}/>
    </>
  );
}
