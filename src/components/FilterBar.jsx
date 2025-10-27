import React from 'react'
import { useFilter } from '../context/FilterContext'

const FilterBar = () => {

    const {state, dispatch} = useFilter()

    const watchList = state.watchList

  return (
    <div className='flex'>
        <input type="text" placeholder='Search movies...'
        value={state.search}
        onChange={(e) => dispatch({type: "SEARCH", payload: e.target.value})}
        />

        <button value={"rating"} onClick={(e) => dispatch({type: "SORT" ,payload: e.target.value})}>sort by rating</button>
        <button value={"name"} onClick={(e) => dispatch({type: "SORT" ,payload: e.target.value})}>sort by name</button>

        <div className="">watchList</div>
        {watchList.map(movies =>(
            <div className="">{movies}</div>
        ))}
        {console.log("watchlist", watchList)}
    </div>
    
  )
}

export default FilterBar
