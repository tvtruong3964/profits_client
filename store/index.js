export const state = () => ({
    data_Array: null
})

export const mutations = {
    setDataArray(state, dataArray) {
        state.data_Array = dataArray;
    }
}

export const getters = {
    getDataArray(state) {
        return state.data_Array;
    }
}