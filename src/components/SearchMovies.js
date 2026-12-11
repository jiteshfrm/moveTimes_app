import { useDispatch } from 'react-redux'
import { updateSearchModel } from '../utils/searchSlice'
import './SearchMovies.scss'
import { suggestedMovies } from '../utils/geminaiSearchApi'
import { useRef, useState } from 'react'
import axios from 'axios'
import { API_OPTIONS, tmdbUrl } from '../utils/Constant'
import { addSuggestedMovies } from '../utils/suggestionSlice'
import MovieSuggestionResult from './MovieSuggestionResult'

const SearchMovies = (props) => {
    const dispatch = useDispatch()
    const movieRef = useRef()
    const [searchError, setSearchError] = useState('')
    const closeMoviePopover = () => {
        //document.querySelector("body").style.overflow = 'auto'
        dispatch(updateSearchModel())
    }
    
    // const suggestedMovies = async() => {
    //     const inputRef = movieRef.current.value;
    //     const querySearch = `Act as a Movie Recommendation System and suggest some movies for the query ${inputRef}. Only give me names of 5 movies, comma seperated Like the example result given ahead. Example Result: Gadar, sholay, Don, Goalmaal, Koi Mil Gaya`
    //     const response = await ai.models.generateContent({
    //         model: "gemini-2.5-flash",
    //         contents: querySearch,
    //     })
    //     console.log(response.text);
    // }
    const getSuggestionMovies = async(movieName) => {
        console.log(movieName, movieName)
            try{
                const data = await axios(tmdbUrl('/search/movie', { query: movieName, page: 1 }), API_OPTIONS)
                console.log(data, "data")
                return data.data.results
                //dispatch(addSuggestedMovies(json.results))
            } catch(err) {
                return  err; 
            }
    }
    const searchMoviesClick = async() => {
        setSearchError('')
        try {
            const inputRef = movieRef.current.value;
            const recommendation = await suggestedMovies(inputRef);
            const movieNames = recommendation ? recommendation.split(",").map((movie) => movie.trim()).filter(Boolean) : [];
            if(movieNames.length > 0) {
                const tmdbResult = await Promise.all(movieNames.map((movie) => getSuggestionMovies(movie)));
                dispatch(addSuggestedMovies({movieName: movieNames, movieResult: tmdbResult}))
            }
        } catch (error) {
            setSearchError(error.message || 'Unable to get movie recommendations. Please try again.')
        }
    }
    return (
        <div className="SearchMoviesContainer">
            <div className='closeBtn' onClick={() => closeMoviePopover()}>&times;</div>
            <div className='movieSearchMainContainer flex'>
                <input placeholder='Search Movies...' className='searchMovies' ref={movieRef} />
                <button className='btn movieSearchBtn' onClick={() => searchMoviesClick()}>Search</button>
                
            </div>
            {searchError && <p role="alert">{searchError}</p>}
            <MovieSuggestionResult />
        </div>
    )
}
export default SearchMovies;
