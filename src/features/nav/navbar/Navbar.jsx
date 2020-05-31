import React, { Component } from "react";
import { Menu } from "semantic-ui-react";
import { Link } from "react-scroll";
import { Spring } from "react-spring/renderprops";

class Navbar extends Component {
  render() {
    return (
      <div className='firstDiv'>
        <div className='navComponent'>
          <Spring
            from={{ opacity: 0, marginTop: -60 }}
            to={{ opacity: 1, marginTop: 0 }}
            config={{ delay: 500, duration: 500 }}
          >
            {(props) => (
              <div style={props}>
                <div className='navigationBar'>
                  <Menu secondary>
                    <Menu.Item>
                      <Link
                        smooth={true}
                        to='homeId'
                        duration={500}
                        activeClass='active'
                        spy={true}
                      >
                        <label id="navLabel">Home</label>
                      </Link>
                    </Menu.Item>

                    <Menu.Item>
                      <Link
                        smooth={true}
                        to='aboutId'
                        duration={500}
                        activeClass='active'
                        spy={true}
                      >
                        <label id="navLabel">About</label>
                      </Link>
                    </Menu.Item>

                    <Menu.Item>
                      <Link
                        smooth={true}
                        to='contactId'
                        duration={500}
                        activeClass='active'
                        spy={true}
                      >
                        <label id="navLabel">Contact</label>
                      </Link>
                    </Menu.Item>
                  </Menu>
                </div>
              </div>
            )}
          </Spring>
        </div>
      </div>
    );
  }
}
export default Navbar;
