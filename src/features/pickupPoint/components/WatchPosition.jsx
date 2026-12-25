import { useEffect } from "react";

export default function WatchPosition({setError , setLocation}) {
  useEffect(() => {
    if (!("geolocation" in navigator)) {
      setError("Browser tidak mendukung Geolocation.");
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: position.timestamp,
        });
      },
      (err) => {
        setError(err.message);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      },
    );

    // Cleanup: wajib agar tracking berhenti saat pindah halaman
    return () => {
      navigator.geolocation.clearWatch(watchId);
    };
  }, []); // [] = hanya daftar listener sekali saat komponen mount

}
