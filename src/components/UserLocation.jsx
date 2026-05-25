function UserLocation({ userLocation }) {

  return (
    <div className="bg-white p-4 rounded-2xl shadow mb-6">

      <h2 className="text-xl font-bold mb-2">
        Your Location
      </h2>

      <p>
        Latitude:
        {userLocation.latitude}
      </p>

      <p>
        Longitude:
        {userLocation.longitude}
      </p>

    </div>
  );
}

export default UserLocation;