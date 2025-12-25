import {createSlice} from "@reduxjs/toolkit";
import {fetchWeather} from "../api/weatherActions.ts";

const messageSlice = createSlice({
    name: 'message',
    initialState: 'Enter city name',
    reducers: {
        setMessage: (_state, action) => action.payload,
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchWeather.pending, () => "Pending")
            .addCase(fetchWeather.rejected, () => "Enter correct city name")
            .addCase(fetchWeather.fulfilled, () => "")

    }

})

export default messageSlice.reducer;
