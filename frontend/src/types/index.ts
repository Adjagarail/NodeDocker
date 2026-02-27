export interface HealthStatus {
  status: string;
  timestamp: string;
  services: Record<string, string>;
}

export interface ApiError {
  error: {
    message: string;
  };
}
