
    import React from 'react';
    import ReactDOM from 'react-dom';


    function App() {
      return (
        <div>
          <header>
            <nav>
              <div className="pic">
                <img id="profilePic" src="https://static.vecteezy.com/system/resources/previews/013/869/390/non_2x/letter-pp-logo-pro-file-pro-pro-free-vector.jpg" alt="" />
                <div id="tooltip" className="tooltip">
                  <h3>Pankaj Pandey</h3>
                  <p><span className="purple">Education:</span> Engineering in IT Branch currently in 4th semester</p>
                  <p><span className="purple">Skill:</span> MERN stack developer, Video Editing, Content Creator</p>
                </div>
              </div>
              <div className="left">Pankaj<span id="pp">Portfolio</span></div>
              <select name="skill" id="skills">
                <option value="">Skills</option>
                <option value="options" data-url="Projects.html">MERN stack developer</option>
                <option value="cat" data-url="https://www.youtube.com/@PankajPandeyfacts7931">Video Editor</option>
              </select>
              <div className="right">
                <ul>
                  <li><a href="index.html" id="home-link" style={{ color: 'yellow' }}>Home</a></li>
                  <li><a href="About.html" id="About-link">About</a></li>
                  <li><a href="Projects.html" id="project-link">Projects</a></li>
                  <li><a href="Contactme.html" id="contact-link">contact me</a></li>
                  <button className="resume"><a href="resume.html">Resume</a></button>
                </ul>
              </div>
            </nav>
          </header>
          <main className="mains">
            <div className="gif">
              <img src="./images/web.gif" alt="" />
            </div>
            <div className="gif1">
              <img src="./images/web.gif" alt="" />
            </div>
            <div className="gif2">
              <img src="./images/web.gif" alt="" />
            </div>
            <section className="firstsection">
              <div className="leftsection">
                HI, My Name is <span className="purple"> Pankaj</span>
                <div> and i am Passionate</div>
                <span id="element"></span>
                <div className="buttons">
                  <button className="btn"><a href="resume.html" id="bton">Download Resume</a></button>
                  <button className="btn"><a href="https://github.com/Pankaj2822004" id="bton">Visit Github</a></button>
                </div>
              </div>
              <div className="rightsection">
                <img src="./images/ppic.jpeg" alt="" />
              </div>
            </section>
            <hr />
            <section className="secondsection">
              <div className="text1">
                <span className="text-grey"> What I Have Done So Far</span>
              </div>
              <div className="text2">
                <h1 className="text-grey2">Learning Experiance</h1>
              </div>
              <div className="box">
                <div className="vertical">
                  <img className="image-top" src="./images/dp1.JPEG" alt="" />
                  <div className="vertical-title">C++ DSA</div>
                  <div className="vertical-des">
                    I learnt many Programming languages like Java , python but my specialisation language  is C++ and javascript . i also solve almost 50 DSA questions in leetcode
                  </div>
                </div>
                <div className="vertical">
                  <img className="image-top" src="./images//web.jpg" alt="" />
                  <div className="vertical-title">MERN stack</div>
                  <div className="vertical-des">
                    i am Learning MERN stack since 1 Year . I made many Projects using HTML & CSS and some projects with Mongodb . and there are almost 3 projects using react
                  </div>
                </div>
                <div className="vertical">
                  <img className="image-top" src="./images//web.jpg" alt="" />
                  <div className="vertical-title">Video Editor</div>
                  <div className="vertical-des">
                    i am Learning Video Editing since 1 year . use use the software VN Editor
                  </div>
                </div>
              </div>
            </section>
            <a id="nextButton">
              <img src="./images/next.png" alt="Description of the image" />
            </a>
            <a id="prevButton">
              <img src="./images//back (1).png" alt="Description of the image" />
            </a>
          </main>
          <footer className="footer">
            <div className="footer-Area">
              Copyright@www.pankajportfolio.com | All rights reserved
            </div>
            <div className="footer first">
              Pankaj Pandey Portfolio
            </div>
            <div className="footer second">
              <ul>
                <li>Home</li>
                <li>services</li>
                <li>Contact</li>
                <li>About</li>
              </ul>
            </div>
            <div className="footer third">
              <ul>
                <li>Home</li>
                <li>services</li>
                <li>Contact</li>
                <li>About</li>
              </ul>
            </div>
            <div className="footer fourth">
              <ul>
                <li>Home</li>
                <li>services</li>
                <li>Contact</li>
                <li>About</li>
              </ul>
            </div>
          </footer>
        </div>
      );
    }

    ReactDOM.render(<App />, document.getElementById('root'));
