import React from "react";
import { useSpring, animated } from "react-spring";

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
        <div className='myName'>
          <h1>Revanth R Prasad</h1>
        </div>
      </div>
      <div className='homePageData'>
      <div className='frontEndFrameWork'>
          <h3>React</h3>
        </div>
        <div className='frontEndtechs'>
          <h3>HTML || CSS || Bootstrap || Javascript</h3>
        </div>
        <div className='frameWorks'>
          <h2>JDBC || Springboot || Java || Hibernate || Servlets</h2>
        </div>
        <div className='backendTech'>
          <h3>SQL</h3>
        </div>
      </div>
    </div>
  );
}
export default Home;
