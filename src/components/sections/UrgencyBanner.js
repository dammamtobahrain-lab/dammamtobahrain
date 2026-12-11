// Booking tip. Never shows invented scarcity ("only N slots left").
export default function UrgencyBanner({ message, cityName }) {

    return (
        <div className="urgency-banner">
            <span className="urgency-dot"></span>
            <span>
                {message || (
                    <>
                        <strong>Booking tip:</strong> Thursday to Saturday is the busiest time on the causeway{cityName ? ` for ${cityName} trips` : ''}. Book a few hours ahead for weekend travel.
                    </>
                )}
            </span>
        </div>
    );
}
