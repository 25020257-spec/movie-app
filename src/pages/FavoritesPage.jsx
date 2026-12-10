import MovieList from "../components/MovieList"
import { useFavorites } from "../context/FavoritesContext"
function FavoritesPage() {
    const { favorites } = useFavorites()
    return (<MovieList data={favorites} error={false} loading={false} ></MovieList>)


}
export default FavoritesPage;