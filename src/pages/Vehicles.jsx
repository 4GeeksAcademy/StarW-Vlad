
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getVehicleById } from "../services/starsWarsServices.js";

export const Vehicles = () => {
  const { theId } = useParams();

  const [vehicles, setvehicles] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchvehicles = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getVehicleById(theId);
        setvehicles(data);
      } catch (err) {
        setError("Error al cargar los datos del vehículo.");
      } finally {
        setLoading(false);
      }
    };
    fetchvehicles();
  }, [theId]);

  
  if (loading) {
    return <div className="container text-center mt-5">Cargando...</div>;
  }
  if (error) {
    return <div className="container text-center mt-5 text-danger">{error}</div>;
  }
  if (!vehicles) {
    return <div className="container text-center mt-5">No se encontró el vehiclesaje.</div>;
  }

  return (
    <div className="container py-5">
      <div className="row align-items-center">
        <div className="col-md-6 text-center">
          <img
            src={vehicles?.image || `https://starwars-visualguide.com/assets/img/vehicles/${theId}.jpg`}
            alt={vehicles.name}
            style={{ width: "100%", maxWidth: "400px", height: "auto", background: "#eee" }}
            onError={e => e.target.src = "https://starwars-visualguide.com/assets/img/placeholder.jpg"}
          />
        </div>
        <div className="col-md-6">
          <h1 className="display-4">{vehicles.name}</h1>
          <p className="lead">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi.
          </p>
        </div>
      </div>
      <hr className="my-4" style={{ borderColor: "#e74c3c" }} />
      <div className="row text-center text-danger fw-bold" style={{ fontSize: "1.2rem" }}>
        <div className="col">Name<br /><span className="text-dark fw-normal">{vehicles.name}</span></div>
        <div className="col">Model<br /><span className="text-dark fw-normal">{vehicles.model}</span></div>
        <div className="col">Cost in Credits<br /><span className="text-dark fw-normal">{vehicles.cost_in_credits}</span></div>
        <div className="col">Manufacturer<br /><span className="text-dark fw-normal">{vehicles.manufacturer}</span></div>
        <div className="col">Cargo Capacity<br /><span className="text-dark fw-normal">{vehicles.cargo_capcity}</span></div>
        <div className="col">Passenger<br /><span className="text-dark fw-normal">{vehicles.passenger}</span></div>
      </div>
      <div className="mt-4">
        <Link to="/">
          <span className="btn btn-primary btn-lg" role="button">
            Back home
          </span>
        </Link>
      </div>
    </div>
  );
};