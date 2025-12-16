import { CircularProgress } from '@mui/material'
import './progress.css'

type Props = {
    height?: string | number;
    width?: string | number;
}

export default function Progress({ height , width }: Props) {
    return (
        <div className='ProgressBox' style={{ height, width }}>
            <CircularProgress />
        </div>
    )
}
