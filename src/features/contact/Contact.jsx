import React, { Component } from "react";
import { Icon, Container } from "semantic-ui-react";
import { Link } from "react-scroll";
import SimpleMap from "../google-map/SimpleMap";

class Contact extends Component {
  render() {
    return (
      <Container>
      <div className='contactComponent' id='contactId'>
        <div id='homeButton'>
          <Link smooth={true} to='homeId' duration={600} >
            <div className='aboutDownIcon'>
              <div className='arrow bounce'>
                <Icon.Group size='big'>
                  <Icon name='home' />
                </Icon.Group>
              </div>
            </div>
          </Link>
        </div>

        <div className='greeting'>
          <h1 id='heading'>Get in touch</h1>
        </div>

        <div className='contactDetails'>
          <div className='igDiv'>
            <a href='https://www.instagram.com/revv_here/'>
              <Icon.Group id='igTheme' size='huge'>
                <Icon name='instagram' />
              </Icon.Group>
              <div id='instaId'>
                <p id='link'>rev_here</p>
              </div>
            </a>
          </div>
          <div className='gmailDiv'>
            <a className='gmailLink' href='https://mail.google.com'>
              <Icon.Group id='gmailTheme' size='huge'>
                <Icon name='at' />
              </Icon.Group>
              <div id='gmailId'>
                <p id='link'>heyimraghu@gmail.com</p>
              </div>
            </a>
          </div>
          <div className='fbDiv'>
            <a href='https://www.facebook.com/revanth.rprasad'>
              <Icon.Group id='fbTheme' size='huge'>
                <Icon name='facebook official' />
              </Icon.Group>

              <div id='fbId'>
                <p id='link'>Revanth</p>
              </div>
            </a>
          </div>
        </div>

        <div className='findMe'>
          <h2>Find me here</h2>
        </div>
        <div className='myMap'>
          <SimpleMap />
        </div>

        <div className='footer'>
          <div id='builtInfo'>
            <div id='builtUsing'>
              <p>Built using</p>
            </div>

            <div id='reactIcon'>
              <Icon.Group id="reactSym"size='big'>
                <Icon name='react' />
              </Icon.Group>

              <p id='credits'>reactjs</p>
            </div>
          </div>
          <div id='thankInfo'>
            <h3>Thank You</h3>
          </div>
          <div id='gitInfo'>
            <a href='https://github.com/revanthRaghuPrasad/'>
              <Icon.Group size='huge'>
                <Icon id='gitIcon' name='github' />
              </Icon.Group>
            </a>
          </div>
        </div>
      </div>
      </Container>
    );
  }
}
export default Contact;
