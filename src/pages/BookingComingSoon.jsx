import ComingSoon from "../components/ComingSoon";

// Where the Booking page's "Book" button lands until online booking is built
// (see ROADMAP-booking.md). Says plainly that nothing was sent, so nobody
// leaves thinking their booking went through.
function BookingComingSoon() {
  return (
    <ComingSoon
      title="Online Booking"
      parentLabel="Book a Service"
      path="/booking/coming-soon"
      description="Online booking for Samba Sound and Event Documentation at SambaSports Youth Trust is coming soon. Contact us to book in the meantime."
      message="Online booking isn't live yet, so your request has not been sent. To book Samba Sound or Event Documentation today, please get in touch with our team directly."
    />
  );
}

export default BookingComingSoon;
