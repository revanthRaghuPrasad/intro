import React, { Component } from "react";
import { Icon } from "semantic-ui-react";
import { Link } from "react-scroll";
import SimpleMap from "../google-map/SimpleMap";

class Contact extends Component {
  render() {
    return (
      <div className='contactComponent' id='contactId'>
        <div id='homeButton'>
          <Link smooth={true} to='homeId' duration={600}>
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
          <div className='contactIcons'>
            <div id='igDiv'>
              <a href='https://www.instagram.com/revv_here/'>
                <Icon.Group size='huge'>
                  <Icon id='igTheme' name='instagram' />
                </Icon.Group>
                <div id='instaId'>
                  <h3>rev_here</h3>
                </div>
              </a>
            </div>
            <div className='gmailDiv'>
              <a href='https://mail.google.com'>
                <Icon.Group size='huge'>
                  <Icon id='gmailTheme' name='at' />
                </Icon.Group>
                <div id='gmailId'>
                  <h3>heyimraghu@gmail.com</h3>
                </div>
              </a>
            </div>
            <div className='fbDiv'>
              <a href='https://github.com/revanthRaghuPrasad/intro'>
                <Icon.Group size='huge'>
                  <Icon name='facebook official' />
                </Icon.Group>

                <div id='fbId'>
                  <h3>Revanth</h3>
                </div>
              </a>
            </div>
          </div>
        </div>
        <div className='findMe'>
          <h2>Find me here</h2>
        </div>
        <div className='myMap'>
          <SimpleMap />
        </div>
        <div className='footer'>
          <div className='builtInfo'>
            <h4>Built using</h4>
            <div id='reactSym'>
              <Icon.Group size='big'>
                <Icon name='react' />
              </Icon.Group>
              <h3 id='credits'>reactjs</h3>
            </div>
          </div>
          <div className='thankInfo'>
            <h1>Thank You</h1>
          </div>
          <div className='gitInfo'>
            <a href='https://github.com/revanthRaghuPrasad/'>
              <Icon.Group size='huge'>
                <Icon id="gitIcon" name='github' />
              </Icon.Group>
            </a>
          </div>
        </div>
      </div>
    );
  }
}
export default Contact;
