"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = handler;
// pages/api/quotes.js
var quotes = ["Believe you can and you're halfway there.", "Success is not final, failure is not fatal.", "The only way to do great work is to love what you do.", "Act as if what you do makes a difference. It does.", "You miss 100% of the shots you don't take."];

function handler(req, res) {
  var randomIndex = Math.floor(Math.random() * quotes.length);
  res.status(200).json({
    quote: quotes[randomIndex]
  });
}
//# sourceMappingURL=quotes.dev.js.map
