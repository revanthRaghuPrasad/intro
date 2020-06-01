import React from "react";
import { Icon, Image } from "semantic-ui-react";
import { Link } from "react-scroll";

function About() {
  return (
    
      <div className='aboutComponent' id='aboutId'>
        
          <div id='aboutCard'>
            <h1 className='aboutId'>About me</h1>
            <h2>Hi there,</h2>
            <h3>
              I'm <span id='colorChange'>Revanth</span>
            </h3>
            <p id='aboutContent'>
              I'm from <span id='colorChange'>Bangalore,India. </span>I choose
              to be a <span id='colorChange'>Software developer</span> to bring
              my ideas to life and help others see what I think a better world
              ... It gave me paper to write, and I knew what I was doing.
            </p>
          </div>
          <div className='proficiency'>
            <div>
              <h1 id='proId'>Proficiency</h1>
            </div>
            {/* about component latest update */}
              <div className='htmlImg'>
                <Image src='/assets/images/hcj.png' />
              </div>
              <div className='bootstrapImg'>
                <Image src='/assets/images/bootstrap.png' />
              </div>
              <div className='javaImg'>
                <Image src='/assets/images/java.png' />
              </div>
              <div className='springImg'>
                <Image src='/assets/images/spring.png' />
              </div>
              <div className='hibernateImg'>
                <Image src='/assets/images/hibernate.png' />
              </div>
              <div className='dbmsImg'>
                <Image src='/assets/images/dbms.png' />
              </div>
           
        </div>

        <Link smooth={true} to='contactId' duration={300}>
          <div className='aboutDownIcon'>
            <div className='arrow bounce'>
              <Icon.Group size='big'>
                <Icon name='hand point down outline' />
              </Icon.Group>
            </div>
          </div>
        </Link>
      </div>
    
  );
}

export default About;
