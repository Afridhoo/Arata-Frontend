export function Normalize(data) {
  return data?.map((s) => {
    const { properties } = s;
    const { name, county, state, postcode, lat, lon, place_id, formatted } =
      properties;
    return { name, county, state, postcode, lat, lon, place_id, formatted };
  });
}

export function NormalizeReverse(data) {
  const {
    street,
    neighbourhood,
    district,
    county,
    state,
    postcode,
    formatted,
    lat,
    lon,
    place_id,
    village,
    city,
  } = data;

  return {
    street,
    neighbourhood: neighbourhood || village,
    district,
    county: county || city,
    state,
    postcode,
    formatted,
    lat,
    lon,
    place_id,
  };
}
