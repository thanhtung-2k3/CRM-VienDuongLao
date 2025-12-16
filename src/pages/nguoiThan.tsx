import { useEffect, useState } from 'react';
import { CONFIG } from '../config-global';
import { NguoiThanView } from '../sections/nguoiThan/view';
import type { responseNguoiThan } from '../models/nguoithan.model';
import { nguoiThanApi } from '../apis/nguoiThan.api';

// ----------------------------------------------------------------------

export default function Page() {
  const [nguoiThans, setNguoiThans] = useState<responseNguoiThan[]>([]);
  const fetchData = (page =1,size= 10) => {
   nguoiThanApi.getAll(size,page)
   .then((res)=>{
    if(res.success){
      setNguoiThans(res.data)
    }
   })
  }

  useEffect(() => {
    fetchData();
  }, [])
  return (
    <>
      <title>{`Users - ${CONFIG.appName}`}</title>
      <NguoiThanView data={nguoiThans} reload={fetchData}/>
    </>
  );

  
}
