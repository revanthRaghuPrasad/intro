import React from "react";
import { Icon, Grid, Image } from "semantic-ui-react";
import { Link } from "react-scroll";

function About() {
  return (
    <div className='aboutComponent' id='aboutId'>
      <div className='aboutTiles'>
        <div id='aboutCard'>
          <h1 className="aboutId">About me</h1>
          <h2>Hi there,</h2>
          <h3>I'm Revanth</h3>
          <p id='aboutContent'>
            I choose to be a web developer to bring my ideas to life and help
            others see what I think a better world ... It gave me paper to
            write, and I knew what I was doing.
          </p>
        </div>
        <div className='proficiency'>
          <div>
            <h1 id="proId">Proficiency</h1>
          </div>
          <Grid columns={3} divided>
          
            <Grid.Row>
              <Grid.Column>
                <Image src='https://react.semantic-ui.com/images/wireframe/media-paragraph.png' />
              </Grid.Column>
              <Grid.Column>
                <Image src='https://react.semantic-ui.com/images/wireframe/media-paragraph.png' />
              </Grid.Column>
              <Grid.Column>
                <Image src='https://react.semantic-ui.com/images/wireframe/media-paragraph.png' />
              </Grid.Column>
            </Grid.Row>
          </Grid>
        </div>
      </div>

      <Link smooth={true} to='contactId' duration={600}>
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
