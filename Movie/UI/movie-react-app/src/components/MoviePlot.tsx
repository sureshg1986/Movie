export const MoviePlot = (movieplot: { movieplotdetials: string }) => {
  return movieplot !== undefined ? (
    <p>{movieplot.movieplotdetials}</p>
  ) : (
    <p>Error fetching the data</p>
  );
};
