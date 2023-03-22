const PROXY_CONFIG = [
  {
    context: [
      "/weatherforecast",
      "/api"
   ],
    target: "http://localhost:5085",
    secure: false
  }
]

module.exports = PROXY_CONFIG;
