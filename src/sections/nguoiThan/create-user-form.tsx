import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, InputLabel, MenuItem, Select, TextField, Typography } from '@mui/material';
import { useEffect, useState } from 'react'



// import  cuDanModel  from '../../models/cuDan.model'
// import type { roles_Type } from '../../models/role.model';
// import { rolesApi } from '../../apis/roles';
// import { userApi } from '../../apis/user.api';
import Progress from '../../components/customs/progress/progress';
import type { createCuDan } from '../../models/cudan.model';
// eslint-disable-next-line import/no-unresolved
import { cuDanModel } from '../../models/cudan.model';



type Props = {
    open: boolean;
    handleClose: () => void;
    reload?: () => void;
}

export default function CreateUserForm({ open, handleClose, reload = () => { } }: Props) {
    const [loading, setLoading] = useState<boolean>(false);

    const [formData, setFormData] = useState<createCuDan>(cuDanModel.create);
    const clearData = () => {
        // setFormData(userModel.create);
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        // setFormData((prevData) => ({
        //     ...prevData,
        //     [name]: value,
        // }));
    };

    useEffect(() => {
        if (open) {
            // rolesApi.findAll().then((res) => {
            //     if (res.status === 200) {
            //         setRoles(res.data);
            //     }
            // });
        }
    }, [open]);

    const handleCreate = () => {
        setLoading(true);
        // userApi.create(formData).then((res) => {
        //     if (res.status === 201) {
        //         clearData();
        //         handleClose();
        //         reload();
        //     }
        // }).finally(() => {
        //     setLoading(false);
        // });
    };

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            maxWidth="sm" // Đặt kích thước modal nhỏ hơn
            fullWidth
        >
            <DialogTitle>
                <Typography variant="h5">New User</Typography>
            </DialogTitle>

            <DialogContent dividers>
                {loading && <Progress />}
                {!loading && (
                    <Box component="form" onSubmit={() => { }} noValidate>
                        <TextField
                            required
                            label="Name"
                            name="name"
                            // value={formData.name}
                            onChange={handleChange}
                            fullWidth
                            variant="outlined"
                            size="small"
                            sx={{ mb: 2 }}
                        />

                        <TextField
                            required
                            label="Email"
                            name="email"
                            // value={formData.email}
                            onChange={handleChange}
                            fullWidth
                            variant="outlined"
                            size="small"
                            sx={{ mb: 2 }}
                        />

                        <TextField
                            required
                            label="Password"
                            name="password"
                            type='password'
                            // value={formData.password}
                            onChange={handleChange}
                            fullWidth
                            variant="outlined"
                            size="small"
                            sx={{ mb: 2 }}
                        />

                        <FormControl fullWidth sx={{}}>
                            <InputLabel id="role-select-label">Role</InputLabel>
                            <Select
                                required
                                labelId="role-select-label"
                                id="roleId"
                                name="roleId"
                                // value={formData.roleId}
                                label="Role"
                                // onChange={(e) => setFormData({ ...formData, roleId: e.target.value })}
                            >
                                <MenuItem value="">
                                    <em>Select Role</em>
                                </MenuItem>
                                {/* {roles.map((role) => (
                                    <MenuItem key={role.id} value={role.id}>
                                        {role.name}
                                    </MenuItem>
                                ))} */}
                            </Select>
                        </FormControl>




                    </Box>)}
            </DialogContent>
            <DialogActions>
                <Button onClick={() => { 
                    handleClose(); 
                    clearData() 
                    }} color="inherit">
                    Cancel
                </Button>
                <Button
                    onClick={() => handleCreate()}
                    variant="contained"
                    color="primary"
                >
                    Create
                </Button>
            </DialogActions>
        </Dialog>
    )
}
