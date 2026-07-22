import { motion } from "framer-motion";
import "../styles/Skills.css";


function Skills(){

const skills = [

{
name:"React.js",
icon:"⚛️"
},

{
name:"JavaScript",
icon:"🟨"
},

{
name:"HTML5",
icon:"🌐"
},

{
name:"CSS3",
icon:"🎨"
},

{
name:"Tailwind CSS",
icon:"💨"
},

{
name:"Node.js",
icon:"🟢"
},

{
name:"Express.js",
icon:"🚀"
},

{
name:"MongoDB",
icon:"🍃"
},

{
name:"Git & GitHub",
icon:"🐙"
},

{
name:"VS Code",
icon:"💻"
}

];


return(

<section className="skills" id="skills">


<motion.h2

initial={{
opacity:0,
y:-50
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

transition={{
duration:0.8
}}

>

My <span>Skills</span>

</motion.h2>



<div className="skills-container">


{

skills.map((skill,index)=>(


<motion.div

className="skill-card"

key={index}


initial={{
opacity:0,
y:50
}}


whileInView={{
opacity:1,
y:0
}}


viewport={{
once:true
}}


transition={{

duration:0.5,

delay:index * 0.1

}}


whileHover={{

scale:1.1,

rotate:3

}}


>


<div className="skill-icon">

{skill.icon}

</div>



<h3>

{skill.name}

</h3>



</motion.div>


))


}


</div>

</section>

)

}


export default Skills;