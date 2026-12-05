import { Link } from "react-router-dom";

function Home (){
    return (

        <main>
                <p>Hello, I am</p>
                <h1>Carlos Miguel Bermejo</h1>
                <h2>BSIT Faculty Teacher</h2>

                <p>
                    I teach programming subjects all across the year level. I love doing programming things also
                    problem solving.
                </p>

                <Link to = "/projects"> View my Recent Projects </Link>
        </main>
    );
}

export default Home;