const redis = require("redis");

const redisClient = redis.createClient({
  url: "redis://127.0.0.1:6379",
});

const connectRedis = async () => {
  try {
    await redisClient.connect();
    console.log("Redis connected");
  } catch (err) {
    console.error("Redis error:", err);
  }
};

module.exports = { redisClient, connectRedis };