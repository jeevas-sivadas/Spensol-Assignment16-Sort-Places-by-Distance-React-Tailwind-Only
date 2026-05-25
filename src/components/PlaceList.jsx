import PlaceCard from "./PlaceCard";

function PlaceList({ places }) {

  return (
    <div className="grid gap-4">

      {places.map((place, index) => (

        <PlaceCard
          key={index}
          place={place}
        />

      ))}

    </div>
  );
}

export default PlaceList;