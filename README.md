# Getting Started with Create React App

## Gemini movie recommendations

Create `moveTimes_app/.env.local` and add your Gemini API key:

```env
REACT_APP_GEMINI_API_KEY=your_gemini_api_key
```

Restart `npm start` after changing the file. Create React App embeds `REACT_APP_*` values in the browser bundle, so use a restricted key and do not commit `.env.local`. For production, proxy Gemini requests through a backend to keep the key private.

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

##feature completed
-create React App
-Configured TailwindCss
-Header
-Login Form
-Sign up
-form validation
-firebase setup
-deploying our app to production
-create signup user account
-implement signin api
-created redux store with user slice
-implment logout feature
- if user login or sign up need to navigate to browse page otherwise on click of signout navigate to home page
-register tmdb api
-call api get access token and get data for movies list now playing
-custom hook for now playing api and movielist api
- create slice for movelist
-update store with movie data
-custom hook for trailer video
-update store with viedo data
-embeded the youtube video and make it auto play and mute
-build secondary component
-add popular, toprated, upcoming movie api call and custom hook

-configured tailwindCss
#feature
- signin and singup - if u not logined and user try to access browser page then move to login page
    -once login then move to browser page
-browser page - after login will see this
    - Header
    - mainMovie banner and background trailer
    -title and description, play button
    - movies suggestion
        -movies list >>> vertical scroll
    -netFlixGPT
        -search Bar
        -Movie suggestion



