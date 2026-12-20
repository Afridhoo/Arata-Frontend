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
  } = data;

  return {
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
  };
}
