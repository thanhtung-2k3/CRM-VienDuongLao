import { useEffect, useState } from 'react';
import { CONFIG } from '../../config-global';
import { CuDanView } from '../../sections/cuDan/view';
import type { responseCuDan } from '../../models/cudan.model';
import { cuDanApi } from '../../apis/cuDan.api';

// ----------------------------------------------------------------------

export default function Page() {
  const [cuDans, setCuDans] = useState<responseCuDan[]>([]);
  const [total, setTotal] = useState(0)
  const fetchData = () => {
    cuDanApi.search().then((res) => {
      if (res.success) {
        setCuDans(res.data);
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
      <CuDanView data={cuDans} reload={fetchData} total={total}/>
    </>
  );
}
 