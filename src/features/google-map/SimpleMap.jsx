import React, { Component } from "react";
import GoogleMapReact from "google-map-react";
import { Icon } from "semantic-ui-react";

const AnyReactComponent = () => <Icon name='map marker alternate' size='big' color='red' />;

class SimpleMap extends Component {
  static defaultProps = {
    center: {
      lat: 12.883629,
      lng: 77.547105,
    },
    zoom: 15,
  };

  render() {
    return (
      // Important! Always set the container height explicitly
      <div style={{ height: "180px", width: "100%" }}>
        <GoogleMapReact
          bootstrapURLKeys={{ key: "AIzaSyCVyLI5nA-ijq4Ec5vKXfIb_FXAPQmjOBg" }}
          defaultCenter={this.props.center}
          defaultZoom={this.props.zoom}
        >
          <AnyReactComponent lat={12.883945} lng={77.546661} />
        </GoogleMapReact>
      </div>
    );
  }
}

export default SimpleMap;
