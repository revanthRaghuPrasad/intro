import React from "react";
import { Icon } from "semantic-ui-react";
import { Link } from "react-scroll";


function About() {
  
  return (
    <div className='aboutComponent' id='aboutId'>
      <div className='aboutTiles'>
        <div id="title"><h1>About me</h1></div>
        
      </div>

      <Link
        smooth={true}
        to='contactId'
        duration={600}
      >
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
