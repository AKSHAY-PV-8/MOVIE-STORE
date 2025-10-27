import axios from "axios"

export const getMovies = async (query) => {
    const res = await axios.get(`https://api.tvmaze.com/search/shows?q=${query}`)
    return res.data;
}