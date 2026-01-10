import React, { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { report } from 'process';

const ImagePopup = ({ imageUrl, altText }: { imageUrl: string; altText: string }) => {
  const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div>
      <Box
        component="img"
        src={imageUrl}
        onClick={handleClickOpen}
        sx={{
          width: 48,
          height: 48,
          borderRadius: '50%',
          objectFit: 'cover',
          border: '1px solid #eee',
        }}
      />
      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <Box display="flex" justifyContent="flex-end">
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </Box>

        <DialogContent sx={{ padding: 0 }}>
          <CardMedia
            component="img"
            image={imageUrl}
            alt={altText}
            sx={{
              maxHeight: '80vh',
              width: '100%',
              objectFit: 'contain',
            }}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ImagePopup;
