import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from "axios"

// get admin from localStorage
const adminFromStorage = JSON.parse(localStorage.getItem("admin"))

// ✅ Admin login
export const adminLogin = createAsyncThunk(
    "admin/login",
    async (credentials, { rejectWithValue }) => {
        try {
            const response = await axios.post(
                "http://localhost:8080/api/users/admin/login",
                credentials
            )

            return response.data

        } catch (error) {
            return rejectWithValue(
                (error.response &&
                    error.response.data &&
                    error.response.data.message) ||
                "Admin login failed"
            )
        }
    }
)

const initialState = {
    admin: adminFromStorage ? adminFromStorage : null,
    isLoading: false,
    isError: false,
    isSuccess: false,
    message: "",
}

const adminSlice = createSlice({
    name: "admin",
    initialState,
    reducers: {
        resetAdmin: (state) => {
            state.isLoading = false
            state.isError = false
            state.isSuccess = false
            state.message = ""
        },

        logoutAdmin: (state) => {
            state.admin = null
            localStorage.removeItem("admin")
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(adminLogin.pending, (state) => {
                state.isLoading = true
            })
            .addCase(adminLogin.fulfilled, (state, action) => {
                state.isLoading = false
                state.isSuccess = true
                state.admin = action.payload

                // ✅ Save admin
                localStorage.setItem("admin", JSON.stringify(action.payload))
            })
            .addCase(adminLogin.rejected, (state, action) => {
                state.isLoading = false
                state.isError = true
                state.message = action.payload
                state.admin = null
            })
    },
})

export const { resetAdmin, logoutAdmin } = adminSlice.actions

export default adminSlice.reducer
