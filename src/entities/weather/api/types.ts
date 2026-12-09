export type CoordinateDataType = {
  results?: {
    name: string;
    latitude: number;
    longitude: number;
  }[];
};

export type WeatherForecastResponseType = {
  current: {
    temperature_2m: number;
    weather_code: number;
  };
  current_units: {
    temperature_2m: string;
  };
};
