import { useLocalStorage } from "../hooks/useLocalStorage"
import { createContext, useContext } from "react";
const FavoritesContext = createContext();
export function FavoritesProvider({ children }) {
    const [favorites, setFavorites] = useLocalStorage("favorites");
    function toggleFavorite(movie) {
        if (isFavorite(movie.id)) {
            const newList = favorites.filter((movie1) => movie1.id !== movie.id)
            setFavorites(newList)
        }
        else {
            setFavorites([...favorites, movie])
        }
    }

    function isFavorite(id) {
        return favorites.some((movie) => movie.id === id)
    }
    return (

        <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
            {children}
        </FavoritesContext.Provider>
    )

}
export function useFavorites() {
    return useContext(FavoritesContext);
}