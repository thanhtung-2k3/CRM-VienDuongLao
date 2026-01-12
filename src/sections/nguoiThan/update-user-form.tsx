import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, InputLabel, MenuItem, Select, TextField, Typography } from '@mui/material';
import { useEffect, useState, useCallback } from 'react'
// import userModel from '../../models/user.model';
// import type { user_Create, user_Info, user_Type, user_Update } from '../../models/user.model';
// import type { roles_Type } from '../../models/role.model';
// import { rolesApi } from '../../apis/roles';
// import { userApi } from '../../apis/user.api';
import Progress from '../../components/customs/progress/progress';



type Props = {
    item: any,
    loading: boolean,
    open: boolean,
    editForm: (open: boolean, item: any) => void
}

export default function UpdateUserForm({ item, loading, open, editForm }: Props) {
    const [formData, setFormData] = useState<any>({});
    const [data, setData] = useState<any>(item)
    const [roles, setRoles] = useState<any>([]);
    const [blocks, setBlocks] = useState([true, false, null]);

    useEffect(() => {
        if (item) {
            setData(item);
        }

    }, [item])

    const clearData = () => {
        // setFormData(userModel.create);

    }

    const clearDataCb = useCallback(() => {
        // setFormData(userModel.create);
    }, []);

    const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        // const { name, value } = e.target;
        // setFormData((prevData) => ({
        //     ...prevData,
        //     [name]: value,
        // }));
        // setData((prevData) => ({
        //     ...prevData,
        //     [name]: value,
        // }));
    }, []);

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
        // userApi.create(formData).then((res) => {
        //     if (res.status === 201) {
        //         clearData();
        //         editForm(false, userModel.init);
        //     }
        // }).finally(() => {

        // });
    };

    const handleCancel = useCallback(() => {
        clearDataCb();
    }, [clearDataCb]);

    const handleCreateClick = useCallback(() => {
        handleCreate();
    }, [handleCreate]);

    return (
        <Dialog
            open={open}
            onClose={() => { 
                // editForm(false, userModel.init) 
            }}
            maxWidth="sm" // Đặt kích thước modal nhỏ hơn
            fullWidth
        >
            <DialogTitle>
                <Typography variant="h5">Edit User</Typography>
            </DialogTitle>

            <DialogContent dividers>
                {loading && <Progress />}
                {!loading && (
                    <Box component="form" onSubmit={() => { }} noValidate>
                        <TextField
                            required
                            label="Name"
                            name="name"
                            value={data.name}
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
                            value={data.email}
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
                                value={data.roleId}
                                label="Role"
                                onChange={(e) => setData({ ...data, roleId: e.target.value })}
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
                <Button onClick={handleCancel} color="inherit">
                    Cancel
                </Button>
                <Button onClick={handleCreateClick} variant="contained" color="primary">
                    Create
                </Button>
            </DialogActions>
        </Dialog>
    )
}
