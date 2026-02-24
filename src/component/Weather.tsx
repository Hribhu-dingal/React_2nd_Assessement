import {
  Box,
  Button,
  Container,
  Skeleton,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import axios from "axios";
import React, { useState } from "react";
import type { WeatherType } from "../typescript/interface/weather.interface";
import SearchIcon from "@mui/icons-material/Search";
import LocationOnIcon from "@mui/icons-material/LocationOn";

const Weather = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [weather, setWeather] = useState<WeatherType | null>(null);
  const [location, setLocation] = useState<string>("");
  const [tempUnit, settempUnit] = useState<"celsius" | "fahrenheit">("celsius");

  const API_KEY = "6b94627507f54e45cca1847cead8b2a0";

  const handleSearch = async () => {
    if (!location) {
      setError("No location entered");
      setWeather(null);
      return;
    }

    setWeather(null);
    setLoading(true);
    try {
        setError('')
      const response = await axios.get(
        "https://api.openweathermap.org/data/2.5/weather",
        {
          params: {
            q: location,
            appid: API_KEY,
            units: "metric",
          },
        },
      );
      setWeather(response?.data);
      setLocation("");
    } catch (error: any) {
      setError("Location Not Found");
    } finally {
      setLoading(false);
    }
  };

  const handlUnitChange = (
    _: React.MouseEvent,
    newUnit: "celsius" | "fahrenheit",
  ) => {
    if (newUnit !== null) {
      settempUnit(newUnit);
    }
  };

  const tempChange = () => {
    if (!weather) return;

    const newTemp = weather?.main?.temp;
    if (tempUnit === "fahrenheit") {
      return (newTemp * 9) / 5 + 32;
    }

    return newTemp;
  };

  return (
    <>
      <Container
        maxWidth="sm"
        sx={{
          p: 4,
          borderRadius: "10px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Box
          sx={{
            borderRadius: "16px",
            background: "rgba(134, 176, 255, 0.82)",
            backdropFilter: "blur(60px)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
            border: "1px solid rgba(255,255,255,0.3)",
            display: "flex",
            flexDirection: "row",
            gap: 4,
            justifyContent: "center",
            py: 2,
          }}
        >
          <TextField
            id="outlined-basic"
            label="Enter Location"
            variant="outlined"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            error={!!error}
            helperText={error}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "30px",
                backgroundColor: "white",
                overflow: "hidden",
              },
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "rgba(0, 0, 0, 0.23)",
              },
              width: 3 / 4,
            }}
          />
          <Button
            variant="text"
            onClick={handleSearch}
            sx={{
              borderRadius: "100px",
              background: "white",
              color: "blue",
              height: "56px",
              minWidth: "56px",
            }}
          >
            <SearchIcon />
          </Button>
        </Box>

        {loading ? (
          <Box sx={{ mt: 4 }}>
            <Skeleton />
            <Skeleton animation="wave" />
            <Skeleton animation={false} />
          </Box>
        ) : (
          weather && (
            <Box
              sx={{
                p: 4,
                borderRadius: "16px",
                background: "rgba(134, 176, 255, 0.82)",
                backdropFilter: "blur(60px)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
                border: "1px solid rgba(255,255,255,0.3)",
                mt: 4,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-around",
                }}
              >
                <Box
                  sx={{
                    color: "rgb(255, 255, 255)",
                    textAlign: "center",
                    fontWeight: "bold",
                  }}
                >
                  <Typography variant="h4">
                    <LocationOnIcon />
                    {weather.name}
                  </Typography>

                  <Box
                    component="img"
                    src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                    alt="weather icon"
                    sx={{ width: 120, height: 120 }}
                  />

                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: "bold",
                    
                    }}
                  >
                    {tempChange()?.toFixed()}{" "}
                    {tempUnit === "celsius" ? "°C" : "°F"}
                  </Typography>

                  <Typography variant="subtitle1" sx={{ fontWeight: "bold",  mt:2}}>
                    {weather.weather[0].description.toUpperCase()}
                  </Typography>

                  <ToggleButtonGroup
                    value={tempUnit}
                    exclusive
                    onChange={handlUnitChange}
                    sx={{ my:2}}
                  >
                    <ToggleButton
                      value="celsius"
                      sx={{ maxHeight: "36px", color: "white" }}
                    >
                      °Celcius
                    </ToggleButton>
                    <ToggleButton
                      value="fahrenheit"
                      sx={{ maxHeight: "36px", color: "white" }}
                    >
                      °Fahrenheit
                    </ToggleButton>
                  </ToggleButtonGroup>
                </Box>

              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  gap: 4,
                  px: 4,
                  py: 2,
                  mt: 2,
                  color: "white",
                }}
              >
                <Box
                  sx={{
                    textAlign: "center",
                    backgroundColor: "rgba(140, 168, 227, 0.57)",
                    border: "1px solid rgba(255, 255, 255, 0.13)",
                    boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                    borderRadius: "5px",
                    backdropFilter: "blur(60px)",
                    p: 1.5,
                    width: 1 / 3,
                  }}
                >
                  <Typography variant="subtitle2">Pressure</Typography>
                  <Typography variant="h6">
                    {weather.main.pressure} mb
                  </Typography>
                </Box>

                <Box
                  sx={{
                    textAlign: "center",
                    backgroundColor: "rgba(140, 168, 227, 0.57)",
                    border: "1px solid rgba(255, 255, 255, 0.13)",
                    boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                    borderRadius: "5px",
                    backdropFilter: "blur(60px)",
                    p: 1.5,
                    width: 1 / 3,
                  }}
                >
                  <Typography variant="subtitle2">Humidity</Typography>
                  <Typography variant="h6">
                    {weather.main.humidity} %
                  </Typography>
                </Box>

                <Box
                  sx={{
                    textAlign: "center",
                    backgroundColor: "rgba(140, 168, 227, 0.57)",
                    border: "1px solid rgba(255, 255, 255, 0.13)",
                    boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                    borderRadius: "5px",
                    backdropFilter: "blur(60px)",
                    p: 1.5,
                    width: 1 / 3,
                  }}
                >
                  <Typography variant="subtitle2">Wind Speed</Typography>
                  <Typography variant="h6">
                    {weather.wind.speed} km/h
                  </Typography>
                </Box>
              </Box>
            </Box>
          )
        )}
      </Container>
    </>
  );
};

export default Weather;
