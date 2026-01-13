import React from 'react'
import './About.css'
import about_image from "../../assets/about.png";
import play_icon from "../../assets/play-icon.png";

const About = () => {
  return (
    <div className='about'>
      <div className="about-left">
        <img src={about_image} alt="" className="about_image" />
        <img src={play_icon} alt="" className="play_icon" />
      </div>
      <div className="about-right">
        <h2>ABOUT UNIVERSITY</h2>
        <h3>Nurturing Tommorrow's Leaders Today</h3>
        <p>
            Embark on a transformative educational journey with our university's comprehensive
            education programs. Our cutting-edge curriculam is desined to empower students with
            the knowledge, skill and experiences needed to excel in the dynamic field of education.
        </p>
        <p>
            With a focus on innovation, hands-on leaning, and personalized mentorship, our programs
            prepare aspiring educators to make a meaningful impact in classrooms, schools,and communites.
        </p>
        <p>
            weather you aspire to become a teacher, administrator,counselor, or educational leader,our
            diverse range of programs offer the perfect perfect pathway to achieve your goals and unlock
            your full potential in shaping the future of education.
        </p>

      </div>
    </div>
  )
}

export default About
