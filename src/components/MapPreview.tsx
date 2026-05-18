"use client";

interface MapPreviewProps {
  location: string;
}

export default function MapPreview({ location }: MapPreviewProps) {
  const encoded = encodeURIComponent(location);
  const mapUrl = `https://maps.google.com/maps?q=${encoded}&output=embed`;

  return (
    <div className="overflow-hidden rounded-2xl bg-gray-100 shadow-sm">
      <iframe
        src={mapUrl}
        width="100%"
        height="220"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title={`Map of ${location}`}
      />
    </div>
  );
}
