import express from "express";
import errorHandler from "./error.middleware.js";
import jobRouter from "./routes/job.router.js";
import "dotenv/config"
const app = express();


app.use(express.json());



const PORT = process.env.PORT || 3000;

app.use("/api/jobs", jobRouter);

// ERROR HANDLING MIDDLEWARE.
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
