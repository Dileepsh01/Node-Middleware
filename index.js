const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// app.get("/user/:id", (req, res) => {
//   const id = req.params.id;

//   if (!id) {
//     return res.status(404).json({
//       message: "user not found",
//     });
//   }
//   res.json({
//     message: "user found",
//     id: id,
//   });
// });

// app.post("/jsondata", (req, res) => {
//   res.json({
//     message: "user send successfully",
//     data: req.body,
//   });
//   console.log(req.body);
// });

//middle ware apply to all routes

const checkAge = (req, res, next) => {
  const ch_age = req.query.age;
  if (!ch_age || ch_age <= 18) {
    res.status(404).send("Alert ! You can not Access this Url ");
  } else {
    next();
  }
};

// second middle for specefic route

const Maintnance = (req, res, next) => {
  const urg = req.query.type;
  if (!urg || urg === "") {
    res
      .status(500)
      .send("you can access this page its running on maintannace ");
  } else {
    next();
  }
};

// app.use(checkAge);
app.get("/users", checkAge, (req, res) => {
  res.send("user page " + req.query.age);
});

app.get("/", (req, res) => {
  res.send("home page");
});

app.get("/dashboard", Maintnance, (req, res) => {
  res.send("dashboard page " + req.query.type);
});

// error handling by middleware
app.use((error, req, res, next) => {
  res.status(500).json({
    message: error.message || "server internal error",
  });
});

// unusual routes to try access
app.use((req, res) => {
  res.status(404).json({
    message: "something broke!",
  });
});

// running on port
app.listen(3000, () => {
  console.log("server running on port ");
});
