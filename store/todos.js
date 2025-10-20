export const state = () => ({
    list: []
})

export const mutations = {
    add1(state, text) {
        state.list.push(text)
        console.log("***state.list" + state.list)
    }
}