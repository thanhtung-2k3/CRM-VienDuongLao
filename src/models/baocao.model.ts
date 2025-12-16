
export type responseBaoCao= {
   ma_bao_cao: string,
   ngay_bao_cao: Date,
   noi_dung: string,
   ma_cu_dan: string
   loai_bao_cao: 'hang_ngay' | 'hang_tuan' | 'hang_thang',
   tinh_trang_suc_khoe: string,
   anh_bao_cao: null | File[]
   email_gui: string,
   tinh_trang_gui: 'da_gui' | 'chua_gui'
}

 const init= {
   ma_bao_cao: '',
   ngay_bao_cao: new Date,
   noi_dung: '',
   ma_cu_dan: '',
   loai_bao_cao: 'hang_ngay' as 'hang_ngay' | 'hang_tuan' | 'hang_thang',
   tinh_trang_suc_khoe: '',
   anh_bao_cao: null as null | File[],
   email_gui: '',
   tinh_trang_gui:'chua_gui' as  'da_gui' | 'chua_gui'
}

const create = {
    ngay_bao_cao: new Date as Date,
    noi_dung: '',
    ma_cu_dan: '',
    loai_bao_cao: 'hang_ngay' as 'hang_ngay' | 'hang_tuan' | 'hang_thang',
    tinh_trang_suc_khoe: '',
    anh_bao_cao: null as File[] | null,
    email_gui: '',
    tinh_trang_gui: 'chua_gui' as 'da_gui' | 'chua_gui'
}

const update = {

}

export const baoCaonModel = {
    init,
    create,
    update
}

export type createBaoCao = typeof create;
export type updateBaoCao = typeof update;