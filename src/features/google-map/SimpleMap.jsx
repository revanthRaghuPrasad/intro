import React, { Component } from "react";
import GoogleMapReact from "google-map-react";
import { Icon } from "semantic-ui-react";

const AnyReactComponent = () => <Icon name='map marker alternate' size='big' color='red' />;

class SimpleMap extends Component {
  static defaultProps = {
    center: {
      lat: 59.95,
      lng: 30.33,
    },
    zoom: 11,
  };

  render() {
    return (
      // Important! Always set the container height explicitly
      <div style={{ height: "200px", width: "90%" }}>
        <GoogleMapReact
          bootstrapURLKeys={{ key: 'AIzaSyBvTs16LqMIRiI9BdFaAMqJ50RvmiA1t4Y' }}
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
