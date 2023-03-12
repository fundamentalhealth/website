import { useFetch } from '../api/useFetch';

const Home = () => {
    const {data, loading} = useFetch("/data/homepage.json");
    if(loading)
    return(
      <div>loading</div>
    )
    return (
        <div>loaded</div>
    )
}

export default Home;