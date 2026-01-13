import express from "express";
const app=express();
import client from 'prom-client';
import { createLogger, transports } from "winston";
import LokiTransport from "winston-loki";

const options = {
  transports: [
    new LokiTransport({
      host: "http://127.0.0.1:3100"
    })
  ]
};
const logger = createLogger(options);

const collectDefaultMetrics = client.collectDefaultMetrics;
const Registry = client.Registry;
const register = new Registry();
collectDefaultMetrics({ register });

app.get("/metrics",async(req,res)=>{
    res.setHeader
    ("Content-Type",register.contentType);
   const metrics= await register.metrics()
    res.send(metrics);
})
app.get("/",(req,res)=>{
    logger.info("hello world route");
    console.log("default route");
    res.send("hello world");
});
app.get("/health", (req, res) => { console.log("health check route");
   logger.info("health check route");
    res.status(200).send("health ok");
});

app.listen(4000,()=>{console.log("server is running on port 4000")});