import React, { Component } from "react";
import { Menu, Container } from "semantic-ui-react";
import { Link } from "react-scroll";

class Navbar extends Component {
  state = {
    activeItem: "home",
  };

  handleItemClick = (e, { name }) =>
    this.setState({
      activeItem: name,
    });
    

  render() {
    const { activeItem } = this.state;

    return (
        <div>
          <Container className= 'navigationBar'>
        <Menu secondary>
          <Menu.Item
            name='home'
            active={activeItem === "home"}
            onClick={this.handleItemClick}>
                <Link smooth={true} to="homeId" spy={true} activeClass='active'>
                    Home
                </Link>
          </Menu.Item>

          <Menu.Item
            name='about'
            active={activeItem === "about"}
            onClick={this.handleItemClick}>
            <Link smooth={true} to="aboutId" spy={true} activeClass='active'>
                    About
                </Link>
          </Menu.Item>

          <Menu.Item
            name='contact'
            active={activeItem === "contact"}
            onClick={this.handleItemClick}>
            <Link smooth={true} to="contactId" spy={true} activeClass='active'>
                    Contact
                </Link>
          </Menu.Item>
        </Menu>
      </Container>
     </div>
    );
  }
}
export default Navbar;
