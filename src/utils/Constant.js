export const MovieTimesLogo = "MoveTimes";
export const Sign_Out_text = "Sign Out"
export const enterCorrect_userName = 'Please enter correct username';
export const Sign_Up = 'Sign Up'
export const Sign_In = 'Sign In'
export const alreadyMember = 'Already Member'
export const newMember = 'New To MoveTimes?'
export const  SignInNow= 'Sign In Now'
export const  SignOurNow = 'Sign Up Now'
export const  API_OPTIONS= {
    method: 'GET',
    headers: {
      accept: 'application/json',
    }
  };
export const tmdbUrl = (path, params = {}) => {
  const url = new URL(path.replace(/^\/+/, ''), 'https://api.themoviedb.org/3/');
  url.searchParams.set('api_key', process.env.REACT_APP_TMDB_KEY || '');
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));
  return url.toString();
};
export const img_cdn_url = "https://image.tmdb.org/t/p/w400"
export const geminaiKey = 'AIzaSyBrTW0JkPbwNOZGo00hk24wAecs2RUSeCM'
