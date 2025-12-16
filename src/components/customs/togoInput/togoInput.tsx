import { Box, Button, FormControlLabel, Radio, RadioGroup, TextField, Typography } from '@mui/material';
import { useEffect, useState } from 'react';

type Props = {
    onChange: (media: string | File , type: 'url' | 'file', show: boolean) => void;
    type: 'image' | 'video';
    width?: number;
}

export default function TogoInput({ onChange , type = 'image', width }: Props) {
    const [togo, setTogo] = useState<'url' | 'file'>('url');
    const [src, setSrc] = useState<string | File >('');

    const handleTogo = () =>{
        setTogo(togo === 'url' ? 'file' : 'url');
        setSrc('');
    }

    useEffect(() => {
        if (src) {
            onChange(src, togo, true);
        }else{
            onChange('', togo, true);
        }
    }, [src, togo]);

    return (
        <Box sx={{ mt: 2, mb: 1, p: 2, borderRadius: 0, width: width || '100%', overflow: 'hidden' }}>
            <Typography variant="subtitle1" component="legend">Source</Typography>
            <RadioGroup
                row
                name="UploadMethod"
                value={togo}
                onChange={handleTogo}
                sx={{ mb: 2 }}
            >
                <FormControlLabel value="url" control={<Radio size="small" />} label="URL" />
                <FormControlLabel value="file" control={<Radio size="small" />} label="file" />
            </RadioGroup>

            {togo === 'url' ? (
                <TextField
                    fullWidth
                    label="URL video"
                    name="Url"
                    value={src}
                    onChange={(e) => setSrc(e.target.value)}
                    required
                />
            ) : (
                <Button
                    variant="outlined"
                    component="label"
                    fullWidth
                    style={{overflow:"hidden"}}
                    sx={{ height: 56, justifyContent: 'flex-start', color: src ? 'green' : 'inherit' }}
                >
                    {src ? `Đã chọn: ${typeof src === 'string' ? src : src.name}` : 'Chosses file ...'}
                    <input
                        type="file"
                        hidden
                        accept={`${type === 'video' ? 'video/*' : 'image/*'}`}
                        onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                                setSrc(file);
                            }
                        }}
                        required={togo === 'file'}
                    />
                </Button>
            )}
        </Box>
    )
}
