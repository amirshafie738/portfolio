import "./Hero.css"

function HeroSection() {

    return (
        <section class="hero-section">
            <div class="hero-content-left">
                <p className="hero-hi">Hi, I'm🤚</p>
                <h1 className="hero-name">Sara Mohammadi</h1>
                <h5 className="hero-h5">Frontend Developer</h5>
                <p className="hero-desc">Im a frontend developer who loves building beautiful and user-friendly web applications. I enjoy turning ideas into real products.</p>

                {/* icons */}
                <div className="hero-icon-container">
                    <img className="hero-icon" src="icons-github.png"></img>
                    <img className="hero-icon" src="icons-linkedin.png"></img>
                    <img className="hero-icon" src="icons8-twitter-50.png"></img>
                    <img className="hero-icon" src="icons-email.png"></img>
                </div>

                 {/* btns */}
                <div className="hero-btn-container">
                    <a className="hero-btn">View Projects</a>
                    <a className="hero-btn">Contact Me</a>
                </div>
            </div>

            <div className="hero-img">
                <img className="hero-img-me" src="person.png" alt="developer" />
            </div>
        </section>
    )

}

export default HeroSection;