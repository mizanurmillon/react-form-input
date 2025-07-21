import { useState } from "react";

function Skills()
{
    const [skills, setSkills] = useState([]);
    function handleSkills(event) {
        // console.log(event.target.value, event.target.checked);

        if(event.target.checked) {
            setSkills([...skills, event.target.value]);
        }else{
            setSkills([...skills.filter((item)=>item != event.target.value)]);
        }
    }
    return (
        <div>
            <h3>Select Your Skills</h3>
            <input onChange={handleSkills} type="checkbox" id="html" value="html" />
            <label htmlFor="html">HTML</label>
            <br />
            <input onChange={handleSkills} type="checkbox" id="css" value="css" />
            <label htmlFor="css">CSS</label>
            <br />
            <input onChange={handleSkills} type="checkbox" id="javascript" value="javascript" />
            <label htmlFor="javascript">JavaScript</label>
            <br />
            <input onChange={handleSkills} type="checkbox" id="react" value="react" />
            <label htmlFor="react">React</label>
            <br />
            <input onChange={handleSkills} type="checkbox" id="nodejs" value="nodejs" />
            <label htmlFor="nodejs">Node.js</label>
            <br />

            <h2>Your Skills: {skills.toString()}</h2>
        </div>
    )
}

export default Skills;