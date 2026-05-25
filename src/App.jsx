import { useEffect, useState } from "react";

import Header from "./components/Header";
import UserLocation from "./components/UserLocation";
import PlaceList from "./components/PlaceList";

import placesData from "./data/places";

import { getDistance } from "./utils/distance";

function App() {

  const [userLocation, setUserLocation] =
    useState(null);

  const [places, setPlaces] =
    useState([]);

  useEffect(() => {

    navigator.geolocation.getCurrentPosition(
      (position) => {

        const userLat =
          position.coords.latitude;

        const userLon =
          position.coords.longitude;

        setUserLocation({
          latitude: userLat,
          longitude: userLon,
        });

        const sortedPlaces =
          placesData

            .map((place) => {

              const distance =
                getDistance(
                  userLat,
                  userLon,
                  place.latitude,
                  place.longitude
                );

              return {
                ...place,
                distance,
              };
            })

            .sort(
              (a, b) =>
                a.distance - b.distance
            );

        setPlaces(sortedPlaces);
      }
    );

  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <Header />

      {userLocation && (
        <UserLocation
          userLocation={userLocation}
        />
      )}

      <PlaceList places={places} />

    </div>
  );
}

export default App;