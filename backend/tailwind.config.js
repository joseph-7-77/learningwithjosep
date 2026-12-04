const path = require("node:path");

module.exports = {
  content: [path.join(__dirname, "..", "index.html")],
  theme: {
    extend: {}
  },
  plugins: []
};
