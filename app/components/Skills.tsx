export default function Skills(){
    return(
        <div id="skills">
        <div className="skills-title">
            <p>My Skills</p>
            <h1>My Expertise</h1>
        </div>
        <div id="skills-main">
            <ul>
                <li><div id="skill-box">
                    <h3>React</h3> <br/>
                    <p>I've created multiple API based <br/> projects in JavaScript, which <br/> helped me get better at it.</p>
                    <div className="img2"></div>
                </div></li>
                <li><div id="skill-box">
                    <h3>JavaScript</h3> <br/>
                    <p>I've created multiple API based <br/> projects in JavaScript, which <br/> helped me get better at it.</p>
                    <div className="img2"></div>
                </div></li>
                <li><div id="skill-box">
                    <h3>SpringBoot</h3> <br/>
                    <p>Currently working on full stack <br/> Spring boot based projects, which <br/> include a Social Media App.</p>
                    <div className="img2"></div>
                </div></li>
                <li><div id="skill-box">
                    <h3>MySQL</h3> <br/>
                    <p>I've used MySQL as my primary <br/> database for manipulating data in <br/> my SPringBoot project.</p>
                    <div className="img2"></div>
                </div></li>
            </ul>
        </div>
    </div>
    )
}