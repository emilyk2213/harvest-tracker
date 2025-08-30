import RouteButtonComponent from "../../components/RouteButton";

function AddFood() {

    return (
        <>
            <h1>Add Fruit or Vegetable</h1>
            <RouteButtonComponent to="/Home" label="Home Page"></RouteButtonComponent>
        </>
    )
}

export default AddFood;