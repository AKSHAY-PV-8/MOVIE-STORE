import React from 'react'
import {useQuery} from "@tanstack/react-query"
import { useFilter } from '../context/FilterContext'
import { getMovies } from '../api/moviesAPI'

const MoviesList = () => {

  const {state,dispatch} = useFilter()
 

  const{data, isLoading, isError} = useQuery({
    queryKey: ["movies", state.search],
    queryFn: () => getMovies(state.search)
  })

  if(isLoading) return <p>loading.....</p>
  if(isError) return <p>error in fetching data ......</p>

  const movies = data.map(movies => movies.show)
  console.log(movies)

  if(state.sort === "rating"){
    movies.sort((a,b) => (b.rating?.average ||0) - (a.rating?.average ||0))
  }else{
    movies.sort((a,b) => (a.name.localeCompare(b.name)))
  }

  return (
    <div>
      {movies.map(movie => (
        <div className="" key={movie.id}>
          <img src={movie.image?.medium} alt="" />
          <div className="">{movie.name}</div>
          <span>{movie.rating?.average ||0}</span>
          <button onClick={() => dispatch({type: "ADD", payload:movie.name})}>ADD TO WATCH LIST</button>
        </div>
      ))}
      
    </div>
  )
}

export default MoviesList
