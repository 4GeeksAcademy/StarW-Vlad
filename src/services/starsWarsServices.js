
import { Image, useEffect } from 'react';
const BASE_URL = "https://swapi.py4e.com/api";

// Función para manejar la respuesta y errores
async function handleResponse(response) {
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const data = await response.json();
  return data;
}

// Utilidad para extraer el id numérico del campo url
function extractIdFromUrl(url) {
  const match = url && url.match(/(\d+)(?=\/$)/);
  return match ? match[1] : null;
}

// Servicio para obtener la lista de personajes (People)
export const getPeople = async (dispatch) => {
  const data = await handleResponse(await fetch(`${BASE_URL}/people/`));
  if (!data.results || !Array.isArray(data.results)) {
    throw new Error("No se encontraron resultados de personajes");
  }
  const peopleWithId = data.results.map((person) => {
    const id = extractIdFromUrl(person.url);
    return {
      ...person,
      id,
      // Usar imagen de la API si existe, si no, fallback de visualguide
      image: person.image || `https://starwars-visualguide.com/assets/img/characters/${id}.jpg`,
    };
  });
  dispatch({
    type: "load_people",
    payload: peopleWithId,
  });
};

// Servicio para obtener la lista de vehículos
export const getVehicles = async (dispatch) => {
  const data = await handleResponse(await fetch(`${BASE_URL}/vehicles/`));
  if (!data.results || !Array.isArray(data.results)) {
    throw new Error("No se encontraron resultados de vehículos");
  }
  const vehiclesWithId = data.results.map((vehicle) => {
    const id = extractIdFromUrl(vehicle.url);
    return {
      ...vehicle,
      id,
      image: vehicle.image || `https://starwars-visualguide.com/assets/img/vehicles/${id}.jpg`,
    };
  });
  dispatch({
    type: "load_vehicles",
    payload: vehiclesWithId,
  });
};

// Servicio para obtener la lista de planetas
export const getPlanets = async (dispatch) => {
  const data = await handleResponse(await fetch(`${BASE_URL}/planets/`));
  if (!data.results || !Array.isArray(data.results)) {
    throw new Error("No se encontraron resultados de planetas");
  }
  const planetsWithId = data.results.map((planet) => {
    const id = extractIdFromUrl(planet.url);
    return {
      ...planet,
      id,
      image: planet.image || `https://starwars-visualguide.com/assets/img/planets/${id}.jpg`,
    };
  });
  dispatch({
    type: "load_planets",
    payload: planetsWithId,
  });
};

// Detalles centralizados
export const getPersonById = async (id) => {
  const data = await handleResponse(await fetch(`${BASE_URL}/people/${id}/`));
  const normId = extractIdFromUrl(data.url) || String(id);
  return {
    ...data,
    id: normId,
    image: data.image || `https://starwars-visualguide.com/assets/img/characters/${normId}.jpg`,
  };
};

export const getPlanetById = async (id) => {
  const data = await handleResponse(await fetch(`${BASE_URL}/planets/${id}/`));
  const normId = extractIdFromUrl(data.url) || String(id);
  return {
    ...data,
    id: normId,
    image: data.image || `https://starwars-visualguide.com/assets/img/planets/${normId}.jpg`,
  };
};

export const getVehicleById = async (id) => {
  const data = await handleResponse(await fetch(`${BASE_URL}/vehicles/${id}/`));
  const normId = extractIdFromUrl(data.url) || String(id);
  return {
    ...data,
    id: normId,
    image: data.image || `https://starwars-visualguide.com/assets/img/vehicles/${normId}.jpg`,
  };
};

export const addFavorite = async (dispatch, item) => {
  dispatch({
    type: "add_favorite",
    payload: item,
  });
};

export const removeFavorite = async (dispatch, id) => {
  dispatch({
    type: "remove_favorite",
    payload: id,
  });
};