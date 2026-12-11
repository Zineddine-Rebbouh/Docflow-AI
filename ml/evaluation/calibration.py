def temperature_scale(confidence: float, temperature: float) -> float:
    if temperature <= 0:
        raise ValueError("temperature must be positive")
    return min(max(confidence ** (1 / temperature), 0.0), 1.0)
