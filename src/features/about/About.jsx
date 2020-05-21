import React, { useState } from "react";
import { Icon } from "semantic-ui-react";
import { Link } from "react-scroll";
import { useSpring, animated as a } from "react-spring";

function About() {
  const [flipped, set] = useState(false);
  const { transform, opacity } = useSpring({
    opacity: flipped ? 1 : 0,
    transform: `perspective(600px) rotateX(${flipped ? 180 : 0}deg)`,
    config: { mass: 5, tension: 500, friction: 80 },
  });

  return (
    <div className='aboutComponent' id='aboutId'>
      <div className='aboutTiles'>
        <div onClick={() => set((state) => !state)}>
          <a.div
            class='c back'
            style={{ opacity: opacity.interpolate((o) => 1 - o), transform }}
          >
            hello
          </a.div>
          <a.div
            class='c front'
            style={{
              opacity,
              transform: transform.interpolate((t) => `${t} rotateX(180deg)`),
            }}
          >
            Hi
          </a.div>
        </div>
      </div>

      <Link
        smooth={true}
        to='contactId'
        duration={600}
        activeClass='active'
        spy={true}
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
