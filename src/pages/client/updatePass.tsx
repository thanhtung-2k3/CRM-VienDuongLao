import React, { useState } from 'react'
import UpdatePassword from '../../components/customs/form/updatePassword'
import { taiKhoanModel } from '../../models/taiKhoan.model'

export default function UpdatePass() {
  const [taiKhoan,setTaiKhoan] = useState(taiKhoanModel.init)
  const [open] = useState(true)
  return (
    <div>
      <UpdatePassword item={taiKhoan} open={open} openForm={()=>{}}/>
    </div>
  )
}
