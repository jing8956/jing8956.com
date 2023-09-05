const PROXY_CONFIG = [
  {
    context: [
      "/weatherforecast",
      "/api"
   ],
    target: "http://127.0.0.1:7071",
    secure: false
  }
]

module.exports = PROXY_CONFIG;
