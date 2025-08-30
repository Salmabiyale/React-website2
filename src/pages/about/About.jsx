import React from 'react'
import Header from '../../components/Header';
import HeaderImage from '../../images/header_bg_1.jpg';
import StoryImage from '../../images/about1.jpg'
import VisionImage from '../../images/about2.jpg'
import MissionImage from '../../images/about3.jpg'
import './about.css'
const About = () => {
  return (
    <>
    <Header title="About Us" image={HeaderImage}>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam accusamus exercitationem provident magnam doloribus.
    </Header>
    <section className="about__story">
      <div className="container about__story-container">
        <div className="about__section-image">
          <img src={StoryImage}alt="our storyimage" />
        </div>
        <div className="about__section-content">
          <h1>Our Story</h1>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae praesentium dolore sint ut iure officia quia vero, quo at vel error, commodi impedit dignissimos recusandae accusantium sapiente odio voluptatem? Placeat illo, odio rem amet ullam perferendis culpa nihil perspiciatis quia!</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus, alias veniam aspernatur eveniet minus ipsum ut. Autem accusantium quaerat ipsum.</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda recusandae, alias provident maiores ab nobis quisquam explicabo accusamus quos debitis.</p>
        </div>
      </div>

    </section>
    <section className="about__vision">
      <div className="container about__vision-container">
      
        <div className="about__section-content">
          <h1>Our Vision</h1>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae praesentium dolore sint ut iure officia quia vero, quo at vel error, commodi impedit dignissimos recusandae accusantium sapiente odio voluptatem? Placeat illo, odio rem amet ullam perferendis culpa nihil perspiciatis quia! lorem10
            Lorem ipsum dolor sit amet consectetur adipisicing elit. At, tempore.

          </p>
          
          
        </div>
        <div className="about__section-image">
          <img src={VisionImage}alt="our visionimage" />
        </div>
      </div>

    </section>
    <section className="about__mission">
      <div className="container about__mission-container">
        <div className="about__section-image">
          <img src={MissionImage}alt="our storyimage" />
        </div>
        <div className="about__section-content">
          <h1>Our Mission</h1>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae praesentium dolore sint ut iure officia quia vero, quo at vel error, commodi impedit dignissimos recusandae accusantium sapiente odio voluptatem? Placeat illo, odio rem amet ullam perferendis culpa nihil perspiciatis quia!</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus, alias veniam aspernatur eveniet minus ipsum ut. Autem accusantium quaerat ipsum.</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda recusandae, alias provident maiores ab nobis quisquam explicabo accusamus quos debitis.</p>
        </div>
      </div>

    </section>

 
    </>
  )
}

export default About