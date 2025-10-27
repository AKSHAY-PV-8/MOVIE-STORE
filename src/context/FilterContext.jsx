import { createContext, useContext, useReducer } from "react";


const FilterContext = createContext();

const initialvalue = {
    search: "batman",
    sort: "name",
    watchList: []
}



function reducer(state, action) {

    switch(action.type){
        case "SEARCH":
            return {...state, search: action.payload};
        case "SORT":
            return {...state, sort: action.payload};
        case "ADD":
            return {...state, watchList: [...state.watchList,action.payload]}
        default :
            return state
    }

}

export const FilterProvider = ({ children }) => {

    const [state, dispatch] = useReducer(reducer, initialvalue)

    return (
        <FilterContext.Provider value={{ state, dispatch }}>
            {children}
        </FilterContext.Provider>
    )
}

export const useFilter = () => useContext(FilterContext)