function PlaceCard({ place }) {

  return (
    <div className="bg-white p-4 rounded-2xl shadow">

      <h2 className="text-2xl font-bold mb-2">
        {place.name}
      </h2>

      <p>
        Latitude:
        {place.latitude}
      </p>

      <p>
        Longitude:
        {place.longitude}
      </p>

      <p className="text-blue-600 font-bold">
        Distance:
        {place.distance} km
      </p>

    </div>
  );
}

export default PlaceCard;