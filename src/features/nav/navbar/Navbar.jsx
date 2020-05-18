import React, { Component } from "react";
import { Menu } from "semantic-ui-react";
import { Link } from "react-scroll";

class Navbar extends Component {
    state = { activeItem: 'home' }

  handleItemClick = (e, { name }) => this.setState({ activeItem: name })

  render() {
    const { activeItem } = this.state

    return (
      <div className='navigationBar'>
        <div className='ui container'>
          <Menu secondary>
            <Menu.Item
              name='home'
              active={activeItem === "home"}
              onClick={this.handleItemClick}
            >
              <Link smooth={true} to='homeId'>
                Home
              </Link>
            </Menu.Item>

            <Menu.Item
              name='about'
              active={activeItem === "about"}
              onClick={this.handleItemClick}
            >
              <Link smooth={true} to='aboutId'>
                About
              </Link>
            </Menu.Item>

            <Menu.Item
              name='contact'
              active={activeItem === "contact"}
              onClick={this.handleItemClick}
            >
              <Link smooth={true} to='contactId'>
                Contact
              </Link>
            </Menu.Item>
          </Menu>
        </div>
      </div>
    );
  }
}
export default Navbar;
