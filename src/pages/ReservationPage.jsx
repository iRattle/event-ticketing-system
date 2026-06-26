const ReservationPage = () => {
  return (
    <div className="container bg-yellow-200 mx-auto p-6">
      <h1 className="text-3xl font-bold">Reserve Your Ticket</h1>
      <ReservationForm eventId={id} />
    </div>
  );
};

export default ReservationPage;