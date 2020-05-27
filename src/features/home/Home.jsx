import React from "react";
import { useSpring, animated } from "react-spring";
import { Spring } from "react-spring/renderprops";
import { Icon, Container } from "semantic-ui-react";
import { Link } from "react-scroll";

const calc = (x, y) => [
  -(y - window.innerHeight / 2) / 20,
  (x - window.innerWidth / 2) / 20,
  1.1,
];
const trans = (x, y, s) =>
  `perspective(600px) rotateX(${x}deg) rotateY(${y}deg) scale(${s})`;

function Home() {
  const [props, set] = useSpring(() => ({
    xys: [0, 0, 1],
    config: { mass: 5, tension: 350, friction: 40 },
  }));

  return (
    <Container className="container">
    <div id='homeId' className='homeComponent'>
      <div className='circle'>
        <animated.div
          class='card'
          onMouseMove={({ clientX: x, clientY: y }) => set({ xys: calc(x, y) })}
          onMouseLeave={() => set({ xys: [0, 0, 1] })}
          style={{ transform: props.xys.interpolate(trans) }}
        />
      </div>
      <div>
        <Spring
          from={{ opacity: 0 ,marginRight: 100}}
          to={{ opacity: 1 ,marginRight:0}}
          config={{ delay: 1000, duration: 500 }}
        >
          {(props) => (
            <div style={props}>
              <div className='myName'>
                <h1>Revanth R Prasad</h1>
              </div>
            </div>
          )}
        </Spring>
      </div>
      <div>
        <Spring
          from={{ opacity: 0, marginTop: 60 }}
          to={{ opacity: 2, marginTop: 0 }}
          config={{ delay: 1000, duration: 500 }}
        >
          {(props) => (
            <div style={props}>
              <div className='homePageData'>
                <div className='frontEndFrameWork'>
                  <h3 id='skill'>ReactJS</h3>
                </div>
                <div className='frontEndtechs'>
                  <h3 id='skill'>HTML || CSS || Bootstrap || Javascript</h3>
                </div>
                <div className='frameWorks'>
                  <h2 id='skill'>Springboot || Java || Hibernate</h2>
                </div>
                <div className='backendTech'>
                  <h3 id='skill'>SQL</h3>
                </div>
              </div>
            </div>
          )}
        </Spring>
      </div>

      <div>
        <Spring
          from={{ opacity: 0, marginLeft: 500 }}
          to={{ opacity: 5,marginLeft:0 }}
          config={{ delay: 2500, duration: 1000 }}
        >
          {(props) => (
            <div style={props}>
              <Link smooth={true} to='aboutId' duration={600}>
                <div className='downIcon'>
                  <div className='arrow bounce'>
                    <Icon.Group size='big'>
                      <Icon name='hand point down outline' />
                    </Icon.Group>
                  </div>
                </div>
              </Link>
            </div>
          )}
        </Spring>
      </div>
    </div>
    </Container>
  );
}
export default Home;
