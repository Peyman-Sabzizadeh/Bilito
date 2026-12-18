import type { FlightSearchItem } from "../_hooks/useFlightResults";

export const calcTotalPrice = (
  flight: FlightSearchItem,
  adult: number,
  child: number,
  infant: number,
) =>
  adult * flight.adult_price_toman +
  child * flight.child_price_toman +
  infant * flight.infant_price_toman;
