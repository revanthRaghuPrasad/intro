import React, { Component } from "react";
import { Icon } from "semantic-ui-react";
import { Link } from "react-scroll";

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
      </div>
    );
  }
}
export default Contact;
