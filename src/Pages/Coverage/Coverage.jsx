import React from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useLoaderData } from "react-router";
import { useRef } from "react";

const Coverage = () => {
  const position = [23.685, 90.3563];
  const warehouses = useLoaderData();
  const mapRef = useRef(null);

  const handleSearch = (e)=> {
    e.preventDefault();
const location = e.target.location.value;
const district = warehouses.find(c => c.district.toLowerCase().includes(location.toLowerCase()));
if(district){
    const coord = [district.latitude, district.longitude];
    mapRef.current.flyTo(coord, 14)
}
  }
  return (
    <div>
      <h3 className="text-5xl">We are available in 64 District</h3>
      <div className="">
        <form onSubmit={handleSearch}>
          <div className="join">
            <input className="input join-item" name="location" placeholder="search" />
            <button className="btn join-item rounded-r-full"></button>
          </div>
        </form>
      </div>
      <div className="border w-full h-[700px]">
        <MapContainer center={position} zoom={8} scrollWheelZoom={false} ref={mapRef}className="h-[700px] w-full">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {warehouses.map((center, index) => (
            <Marker key={index} position={[center.latitude, center.longitude]}>
              <Popup>
                <strong>{center.district}</strong> <br /> service area: {center.covered_area.join(", ")}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};

export default Coverage;
