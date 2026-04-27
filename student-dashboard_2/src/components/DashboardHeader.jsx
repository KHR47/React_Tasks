function DashboardHeader({ totalFavorites }) {
  return (
    <header className="header">
      <h1> Student Dashboard</h1>
      <p>Favorites: {totalFavorites}</p>
    </header>
  );
}

export default DashboardHeader;
