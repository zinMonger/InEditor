const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // MongoDB 연결 URI (환경변수 또는 기본값 사용)
    const mongoURI =
      process.env.MONGODB_URI || "mongodb://localhost:27017/indoorgml-editor";

    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("MongoDB 연결 성공:", mongoURI);
  } catch (error) {
    console.error("MongoDB 연결 실패:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
