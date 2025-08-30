import Calendar from 'react-calendar'
import RouteButtonComponent from '../../components/RouteButton';

function Home() {
  const today = new Date();
  const currentMonthInText = today.toLocaleString('default', { month: 'long' });
  const year = today.getFullYear();
  const date = today. getDate();
  const currentDate = date + " " + currentMonthInText + " " + year;

  return (
    <>
      <h1>{currentDate.toString()}</h1>
      <RouteButtonComponent to="/AddFood" label="Add Food"></RouteButtonComponent>
      <div><Calendar/></div>
    </>
  )
}

export default Home;
