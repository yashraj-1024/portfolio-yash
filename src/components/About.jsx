import { motion } from "framer-motion";
import "../styles/About.css";


function About(){

return(

<section className="about" id="about">


<motion.div

className="about-container"

initial={{
opacity:0,
y:80
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

transition={{
duration:1
}}

>


<h2>
About <span>Me</span>
</h2>



<p>

I am <strong>Yashraj Pal</strong>, a Computer Science
Engineer and Frontend Developer passionate about
creating modern and user-friendly web applications.

</p>



<p>

I specialize in 
<strong> React.js, JavaScript, HTML, CSS,
Tailwind CSS and MERN Stack.</strong>

I love building responsive UI and solving real-world
problems through code.

</p>




<div className="about-cards">


<motion.div
whileHover={{
scale:1.05
}}
className="about-card"
>

<h3>
🎓 Education
</h3>

<p>
B.Tech Computer Science Engineering
</p>

</motion.div>




<motion.div
whileHover={{
scale:1.05
}}
className="about-card"
>

<h3>
💻 Role
</h3>

<p>
Frontend Developer
</p>

</motion.div>




<motion.div
whileHover={{
scale:1.05
}}
className="about-card"
>

<h3>
📍 Location
</h3>

<p>
Bhopal, Madhya Pradesh
</p>

</motion.div>



</div>


</motion.div>


</section>

)

}


export default About;