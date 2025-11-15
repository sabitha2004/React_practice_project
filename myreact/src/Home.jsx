import "./App.css";
import lordShiva from "/public/lord-shiva.jpg";
function Home() {
    return (
        <main className="section">
            
            <p className="title">My First React Practice code</p>
            <p className="subtitle">Here I'm going to do some task in React js </p>

            <p className="paragraph">
                Here I'm going to do the adding the title,subtitle and paragraph and going to add and background-color.This is my first react project code practice.
            </p>

            <img src={lordShiva} alt="lord-shiva" className="photo" />

            <div className="grid">
                <div className="card">
                    <h3 className="heading">Content-1</h3>
                    <p className="content">This is my first grid item</p>
                </div>
                <div className="card">
                    <h3 className="heading">Content-2</h3>
                    <p className="content">This is my second grid item</p>
                </div>
                <div className="card">
                    <h3 className="heading">Content-3</h3>
                    <p className="content">This is my third grid item</p>
                </div>
            </div>

        </main>
    )
}

export default Home;