
import { createContext, useContext, useReducer } from "react";
import { initialState, BookReducer } from "./BookReducer";

const BookContext = createContext();

export function BookProvider({ children }) {
    const [state, dispatch] = useReducer(
        BookReducer,
        initialState
    );

    return (
        <BookContext.Provider value={{ state, dispatch }}>
            {children}
        </BookContext.Provider>
    );
}

export function useBooks() {
    return useContext(BookContext);
}
